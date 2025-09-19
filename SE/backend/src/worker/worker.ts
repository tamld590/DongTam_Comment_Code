import amqplib from "amqplib";
import axios from "axios";
import { Item } from "../models/item.model";
import "../dbs/init.mongodb";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import FormData from "form-data";
import { finished } from "stream/promises";
import https from "https";
import http from "http";
import mongoose from "mongoose";
import { Result } from "../models/result.model";

// Tải file về local
const downloadFile = async (url: string, dest: string) => {
  const writer = fs.createWriteStream(dest);// Tạo stream để ghi file

  const protocol = url.startsWith("https") ? https : http;//Chọn protocol

  return new Promise<void>((resolve, reject) => {
    protocol
      .get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download file: ${response.statusCode}`));//Lỗi khi tải file
        }

        response.pipe(writer);// Đẩy dữ liệu từ response vào file
        finished(writer).then(resolve).catch(reject);// Đợi ghi file xong rồi mới resolve/reject
      })
      .on("error", reject);//Lỗi khi tải file
  });
};

const startWorker = async () => {
  //Kết nối đến RabbitMQ với vai trò của consumer
  const conn = await amqplib.connect("amqp://127.0.0.1");
  const channel = await conn.createChannel();
  //Khai báo hàng đợi và tạo nếu chưa tồn tại
  await channel.assertQueue("model_queue", {
    durable: true
  });

  console.log("Worker is waiting for messages in model_queue...");
  //Lắng nghe message từ hàng đợi
  channel.consume("model_queue", async (msg) => {
    if (!msg) return;

    const { itemId, fileUrl, pages } = JSON.parse(msg.content.toString());//Giải mã và trích xuất dữ liệu từ message nhận được từ RabbitMQ
    console.log(`Received task for item ${itemId}`);//In ra item id đã nhận được lên console

    // Tạo file name random để tránh trùng
    const fileName = `${uuidv4()}.pdf`;
    const localPath = path.resolve("/mnt/rm/pdfs", fileName);
    console.log("ItemID::::", itemId);
    try {
      // Bước 1: Tải file về
      await downloadFile(fileUrl, localPath);//Tải file về
      console.log(`File downloaded to ${localPath}`);//In ra file đã tải xuống lên console

      const allResults: any[] = [];

      // Bước 2: Gửi từng trang qua model
      for (let i = 0; i < pages; i++) {
        if (!fs.existsSync(localPath)) {
          console.warn(`File ${localPath} not found`);//In ra file không tồn tại
          channel.ack(msg);//Xác nhận message đã xử lý xong
          return;
        }

        const form = new FormData();//Tạo form data

        form.append("file", fs.createReadStream(localPath), {
          filename: path.basename(localPath),
          contentType: "application/pdf",
        });//Thêm file vào form data
        form.append("timeout", "120");//Thời gian timeout

        const modelRes = await axios.post(
          `http://localhost:5858/ai/api/extraction?page_index=${i}`,// Gửi request đến logic xử lý nghiệp vụ của AI
          form,
          {
            headers: form.getHeaders(),
            timeout: 120000,//Thời gian timeout
          }
        );

        const resultResponse = (modelRes as any).data.result;// Mảng chứa kết quả xử lý từ AI cho một trang tài liệu
        console.log("ARRAY LENGTH:::", resultResponse.length);
        const success = (modelRes as any).data.success;//Trạng thái xử lý (true/false) từ AI service

        const resultDocs: any[] = []; // raw data (Mảng chứa dữ liệu đã được chuẩn hóa)

        for (const item of resultResponse) {
          resultDocs.push({
            fieldType: item.fieldType,
            name: item.name,
            id: item.id,
            value: item.value,
            page: i,
            item: new mongoose.Types.ObjectId(itemId),
            status: success ? "SUCCESS" : "FAILURE",
          });//Tạo document result
        }

        console.log(`Processed page ${i + 1}/${pages} for item ${itemId}`);//In ra thông tin đang xử lý trang nào của item nào

        if (resultDocs.length > 0) {
          await Result.insertMany(resultDocs);//Insert result vào database
          console.log(`Inserted ${resultDocs.length} result(s) for page ${i}`);//In ra số lượng result đã insert
        }
        console.log(resultDocs);//In ra resultDocs
        allResults.push(modelRes.data);//Mảng chứa kết quả xử lý từ AI cho tất cả các trang tài liệu
      }
      // Bước 3: Cập nhật item
      await Item.findByIdAndUpdate(itemId, {
        status: "success",
        modelResponseRaw: allResults,
      });
      console.log("Updated")//In ra đã cập nhật

      console.log(`Item ${itemId} updated successfully`);//In ra item đã cập nhật thành công
    } catch (error) {
      if ((error as any).response) {
        console.error("Status:", (error as any).response.status);//In ra status code
        console.error("Data:", (error as any).response.data);//In ra data
        console.error("Headers:", (error as any).response.headers);//In ra headers
      }
      await Item.findByIdAndUpdate(itemId, { status: "failure" });//Cập nhật status của item thành failure
    } finally {
      // Dọn file sau khi xử lý xong
      // if (fs.existsSync(localPath)) {
      //   fs.unlinkSync(localPath);
      //   console.log(`Deleted temp file: ${localPath}`);
      // }
      channel.ack(msg);
    }
  });
};

startWorker();
