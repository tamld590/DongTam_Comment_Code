import path from "path";
import fs from "fs";
import { promisify } from "util";
import { v4 as uuidv4 } from "uuid";

const writeFileAsync = promisify(fs.writeFile);
// lưu trữ dạng local
export const uploadBufferToLocal = async (
  buffer: Buffer,// buffer
  originalName: string,// tên tệp
  mimeType: string// định dạng tệp
): Promise<string> => {
  try {
    if (!buffer || buffer.length === 0) {
      throw new Error("Buffer is empty or invalid");// thông báo lỗi
    }

    const ext = path.extname(originalName).toLowerCase();// xác định định dạng tệp
    let folder = ext === ".png" ? "png" : ext === ".pdf" ? "pdfs" : "others"; // xác định folder là dạng tệp nào

    const folderPath = path.join(process.cwd(), "public", folder);// xác định đường dẫn folder
    if (!fs.existsSync(folderPath)) {
      console.log(`Creating directory: ${folderPath}`);// in ra thông tin file
      fs.mkdirSync(folderPath, { recursive: true });// tạo folder
    }

    const filename = `${uuidv4()}${ext}`;// tạo tên file
    const filePath = path.join(folderPath, filename);// đường dẫn file

    console.log(`Writing file to: ${filePath}, buffer size: ${buffer.length}`);// in ra thông tin file
    await writeFileAsync(filePath, buffer);// ghi file
    console.log("Saved file at:", filePath);// in ra thông tin file

    const fileUrl = `http://localhost:5000/static/${folder}/${filename}`;// url của file
    return fileUrl;// trả về url của file
  } catch (error) {
    console.error("Error in uploadBufferToLocal:", error);// thông báo lỗi
    throw error;
  }
};