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
  const writer = fs.createWriteStream(dest);

  const protocol = url.startsWith("https") ? https : http;

  return new Promise<void>((resolve, reject) => {
    protocol
      .get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download file: ${response.statusCode}`));
        }

        response.pipe(writer);
        finished(writer).then(resolve).catch(reject);
      })
      .on("error", reject);
  });
};
// nơi thực thi RabbitMQ loại consumer
const startWorker = async () => {
  const conn = await amqplib.connect("amqp://127.0.0.1");// kết nối đến RabbitMQ
  const channel = await conn.createChannel();// tạo channel
  await channel.assertQueue("model_queue", {
    durable: true
  });// assert queue

  console.log("Worker is waiting for messages in model_queue...");

  channel.consume("model_queue", async (msg) => {
    if (!msg) return;// nếu không có message

    const { itemId, fileUrl, pages } = JSON.parse(msg.content.toString());
    console.log(`Received task for item ${itemId}`);

    // Tạo file name random để tránh trùng
    const fileName = `${uuidv4()}.pdf`;
    const localPath = path.resolve("/mnt/rm/pdfs", fileName);
    console.log("ItemID::::", itemId);
    try {
      // Bước 1: Tải file về
      await downloadFile(fileUrl, localPath);
      console.log(`File downloaded to ${localPath}`);// in ra thông tin file

      const allResults: any[] = [];

      // Bước 2: Gửi từng trang qua model
      for (let i = 0; i < pages; i++) {
        if (!fs.existsSync(localPath)) {
          console.warn(`File ${localPath} not found`);// in ra thông tin file
          channel.ack(msg);
          return;
        }

        const form = new FormData();

        form.append("file", fs.createReadStream(localPath), {
          filename: path.basename(localPath),// tên file
          contentType: "application/pdf",
        });
        form.append("timeout", "120");// timeout

        const modelRes = await axios.post(
          `http://localhost:5858/ai/api/extraction?page_index=${i}`,// gửi request đến logic của AI (nơi xử lý logic AI)
          form,
          {
            headers: form.getHeaders(),
            timeout: 120000,
          }// timeout
        );

        const resultResponse = (modelRes as any).data.result;
        console.log("ARRAY LENGTH:::", resultResponse.length);// in ra thông tin file
        const success = (modelRes as any).data.success;// dữ liệu thành công

        const resultDocs: any[] = []; // raw data

        for (const item of resultResponse) {
          resultDocs.push({
            fieldType: item.fieldType,
            name: item.name,
            id: item.id,
            value: item.value,
            page: i,
            item: new mongoose.Types.ObjectId(itemId),
            status: success ? "SUCCESS" : "FAILURE",
          });// push vào mảng
        }

        console.log(`Processed page ${i + 1}/${pages} for item ${itemId}`);// truy cập trang hiện tại cho item

        if (resultDocs.length > 0) {
          await Result.insertMany(resultDocs);
          console.log(`Inserted ${resultDocs.length} result(s) for page ${i}`);// chèn thông tin file vào collection Result
        }
        console.log(resultDocs);// in ra thông tin file
        allResults.push(modelRes.data);// push vào mảng
      }
      // Bước 3: Cập nhật item
      await Item.findByIdAndUpdate(itemId, {
        status: "success",
        modelResponseRaw: allResults,// push vào mảng
      });// xử lý logic cập nhật item

      console.log(`Item ${itemId} updated successfully`);// in ra thông tin file
    } catch (error) {
      if ((error as any).response) {
        console.error("Status:", (error as any).response.status);
        console.error("Data:", (error as any).response.data);
        console.error("Headers:", (error as any).response.headers);
      }
      await Item.findByIdAndUpdate(itemId, { status: "failure" });// thực thi cập nhật item
    } finally {
      // Dọn file sau khi xử lý xong
      // if (fs.existsSync(localPath)) {
      //   fs.unlinkSync(localPath);
      //   console.log(`Deleted temp file: ${localPath}`);
      // }
      channel.ack(msg);// nhận message
    }
  });
};

startWorker();
