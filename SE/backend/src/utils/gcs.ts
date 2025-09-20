/**
 * GCS (Google Cloud Storage) - Module tiện ích lưu trữ
 * 
 * Module này cung cấp các chức năng xử lý tải lên và lưu trữ file.
 * Hiện tại đang sử dụng hệ thống file cục bộ làm giải pháp dự phòng hoặc cho môi trường phát triển.
 */

import path from "path";
import fs from "fs";
import { promisify } from "util";
import { v4 as uuidv4 } from "uuid";

// Chuyển đổi fs.writeFile sang sử dụng Promise để có thể dùng với async/await
const writeFileAsync = promisify(fs.writeFile);

/**
 * Tải lên một file từ buffer lên hệ thống file cục bộ
 * 
 * @param {Buffer} buffer - Dữ liệu file dạng Buffer
 * @param {string} originalName - Tên gốc của file (dùng để xác định phần mở rộng)
 * @param {string} mimeType - Loại MIME của file
 * @returns {Promise<string>} Promise trả về URL công khai của file đã tải lên
 * @throws {Error} Nếu buffer rỗng hoặc không hợp lệ
 */
export const uploadBufferToLocal = async (
  buffer: Buffer,
  originalName: string,
  mimeType: string
): Promise<string> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!buffer || buffer.length === 0) {
      throw new Error("Buffer is empty or invalid");
    }

    // Xác định phần mở rộng file và thư mục tương ứng
    const ext = path.extname(originalName).toLowerCase();
    let folder = ext === ".png" ? "png" : ext === ".pdf" ? "pdfs" : "others";

    // Tạo thư mục nếu chưa tồn tại
    const folderPath = path.join(process.cwd(), "public", folder);
    if (!fs.existsSync(folderPath)) {
      console.log(`Creating directory: ${folderPath}`);
      fs.mkdirSync(folderPath, { recursive: true });
    }

    // Tạo tên file duy nhất sử dụng UUID
    const filename = `${uuidv4()}${ext}`;
    const filePath = path.join(folderPath, filename);

    // Write file to disk
    console.log(`Writing file to: ${filePath}, buffer size: ${buffer.length}`);
    await writeFileAsync(filePath, buffer);
    console.log("Saved file at:", filePath);

    // Trả về URL công khai của file đã tải lên
    // Lưu ý: Trong môi trường production, cần thay thế bằng URL thực tế của CDN hoặc dịch vụ lưu trữ
    const fileUrl = `http://localhost:5000/static/${folder}/${filename}`;
    return fileUrl;
  } catch (error) {
    console.error("Error in uploadBufferToLocal:", error);
    throw error; // Re-throw to allow error handling by the caller
  }
};