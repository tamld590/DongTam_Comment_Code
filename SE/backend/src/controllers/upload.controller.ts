import { Request, Response, NextFunction } from "express";
import { uploadBufferToLocal } from "../utils/gcs";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import fileType from "file-type";
import { fromBuffer } from "pdf2pic";
import fs from "fs/promises";
import path from "path";
// Tải file lên
export const uploadFile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const file = (req as any).file;// lấy file
    if (!file) return res.status(400).json({ message: "File is required" });// trả về lỗi

    const type = await fileType.fileTypeFromBuffer(file.buffer);// lấy type file

    let pdfUrl: string = "";// lưu trữ pdf url
    let imageUrls: string[] = [];// lưu trữ image url
    let pages = 1;// lưu trữ số lượng page

    // CASE 1: IMAGE
    if (type?.mime.startsWith("image/")) {
      const image = sharp(file.buffer);// lấy image
      const { width = 600, height = 800 } = await image.metadata();// lấy metadata image

      const pdfDoc = await PDFDocument.create();// tạo pdf
      const page = pdfDoc.addPage([width, height]);// thêm page vào pdf

      const imageBytes = await image.png().toBuffer();// chuyển image thành buffer
      const embedImage = await pdfDoc.embedPng(imageBytes);// thêm image vào pdf

      page.drawImage(embedImage, { x: 0, y: 0, width, height });// vẽ image vào pdf

      const pdfBytes = await pdfDoc.save();// lưu pdf

      // Upload PDF
      pdfUrl = await uploadBufferToLocal(
        Buffer.from(pdfBytes),// lưu pdf
        `${file.originalname.split(".")[0]}.pdf`,// lưu pdf
        "application/pdf"
      );// lưu pdf url

      // Upload PNG
      const pngUrl = await uploadBufferToLocal(
        imageBytes,// lưu image
        `${file.originalname.split(".")[0]}.png`,// lưu image
        "image/png"
      );// lưu image url
      imageUrls.push(pngUrl);// lưu image url
    }

    // CASE 2: PDF
    else if (type?.mime === "application/pdf") {
      const originalPdf = await PDFDocument.load(file.buffer);// tải pdf
      const totalPages = originalPdf.getPageCount();// lấy số lượng page
      pages = totalPages;// lưu trữ số lượng page
      console.log("flag 1: PDF loaded, pages:", totalPages);// in ra số lượng page

      // Upload original PDF
      pdfUrl = await uploadBufferToLocal(
        file.buffer,// lưu pdf
        file.originalname,// lưu pdf
        "application/pdf"
      );// lưu pdf url
      console.log("flag 2: Original PDF uploaded:", pdfUrl);// in ra pdf url

      // Create custom temporary directory
      const tempDir = path.join(process.cwd(), "tmp");// tạo thư mục tạm
      await fs.mkdir(tempDir, { recursive: true });// tạo thư mục tạm

      // Convert to PNG using pdf2pic
      const convert = fromBuffer(file.buffer, {
        density: 100, // Lower DPI to reduce memory usage
        format: "png",
        width: 800, // Smaller dimensions
        height: 1131,
        savePath: tempDir,
      });// chuyển pdf thành png

      console.log("flag 3: Starting PDF to PNG conversion...");// in ra thông tin

      for (let i = 0; i < totalPages; i++) {
        console.log(`Converting page ${i + 1}...`);// in ra thông tin
        const result = await convert(i + 1);
        console.log(`PDF2Pic output path for page ${i + 1}: ${result.path}`);// in ra thông tin

        // Validate output file
        if (!result.path) {
          return res.status(500).json({ message: "Internal server error" });
        }
        try {
          await fs.access(result.path);
          console.log(
            `File exists: ${result.path}, size: ${
              (await fs.stat(result.path)).size
            } bytes`
          );// in ra thông tin
        } catch (err) {
          throw new Error(
            `PDF2Pic output file not found or inaccessible: ${result.path}`
          );// in ra thông tin
        }

        // Process with sharp
        const imageBuffer = await sharp(result.path).toBuffer();
        console.log(
          `Image buffer size for page ${i + 1}: ${imageBuffer.length}`// in ra thông tin
        );

        const pngUrl = await uploadBufferToLocal(
          imageBuffer,
          `${file.originalname.split(".")[0]}_page_${i + 1}.png`,// in ra thông tin
          "image/png"
        );
        console.log(`PNG page ${i + 1} uploaded: ${pngUrl}`);// in ra thông tin 
        imageUrls.push(pngUrl);

        // Clean up temporary file
        await fs
          .unlink(result.path)
          .catch((err) =>
            console.error(`Failed to delete temp file ${result.path}:`, err)
          );
      }
      console.log("flag 4: PDF conversion completed");
    }

    // CASE 3: Unsupported
    else {
      return res.status(400).json({ message: "Unsupported file type" });
    }

    return res.status(200).json({ pdfUrl, imageUrls, pages });
  } catch (error) {
    console.error("Upload error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
