import { Request, Response, NextFunction } from "express";
import { uploadBufferToLocal } from "../utils/gcs";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import fileType from "file-type";
import { fromBuffer } from "pdf2pic";
import fs from "fs/promises";
import path from "path";

export const uploadFile = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Trả về cho client
  next: NextFunction//Tiếp tục xử lý
) => {
  try {
    const file = (req as any).file;
    if (!file) return res.status(400).json({ message: "File is required" });//Trả về file is required nếu không có file

    const type = await fileType.fileTypeFromBuffer(file.buffer);//Lấy type của file

    let pdfUrl: string = "";//Khởi tạo pdfUrl
    let imageUrls: string[] = [];//Khởi tạo imageUrls
    let pages = 1;//Khởi tạo pages

    // CASE 1: IMAGE
    if (type?.mime.startsWith("image/")) {
      const image = sharp(file.buffer);//Tạo image từ file buffer
      const { width = 600, height = 800 } = await image.metadata();//Lấy width và height của image

      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([width, height]);//Thêm page vào pdfDoc

      const imageBytes = await image.png().toBuffer();//Chuyển image thành buffer
      const embedImage = await pdfDoc.embedPng(imageBytes);//Chèn image vào pdfDoc

      page.drawImage(embedImage, { x: 0, y: 0, width, height });//Draw image vào page

      const pdfBytes = await pdfDoc.save();//Lưu pdfDoc

      // Upload PDF
      pdfUrl = await uploadBufferToLocal(
        Buffer.from(pdfBytes),//Chuyển pdfDoc thành buffer
        `${file.originalname.split(".")[0]}.pdf`,//Tạo tên file pdf
        "application/pdf"//Loại file pdf
      );

      // Upload PNG
      const pngUrl = await uploadBufferToLocal(
        imageBytes,//Chuyển image thành buffer
        `${file.originalname.split(".")[0]}.png`,//Tạo tên file png
        "image/png"//Loại file png
      );
      imageUrls.push(pngUrl);
    }

    // CASE 2: PDF
    else if (type?.mime === "application/pdf") {
      const originalPdf = await PDFDocument.load(file.buffer);//Load file pdf
      const totalPages = originalPdf.getPageCount();//Lấy tổng số trang của file pdf
      pages = totalPages;
      console.log("flag 1: PDF loaded, pages:", totalPages);

      // Upload original PDF
      pdfUrl = await uploadBufferToLocal(
        file.buffer,//Chuyển file pdf thành buffer
        file.originalname,//Tạo tên file pdf
        "application/pdf"//Loại file pdf
      );
      console.log("flag 2: Original PDF uploaded:", pdfUrl);

      // Create custom temporary directory
      const tempDir = path.join(process.cwd(), "tmp");//Tạo thư mục tạm
      await fs.mkdir(tempDir, { recursive: true });//Tạo thư mục tạm

      // Convert to PNG using pdf2pic
      const convert = fromBuffer(file.buffer, {
        density: 100, // Lower DPI to reduce memory usage
        format: "png",
        width: 800, // Smaller dimensions
        height: 1131,
        savePath: tempDir,
      });

      console.log("flag 3: Starting PDF to PNG conversion...");

      for (let i = 0; i < totalPages; i++) {
        console.log(`Converting page ${i + 1}...`);//In ra trang đang chuyển đổi
        const result = await convert(i + 1);//Chuyển đổi trang pdf thành png
        console.log(`PDF2Pic output path for page ${i + 1}: ${result.path}`);//In ra đường dẫn của file png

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
          );
        } catch (err) {
          throw new Error(
            `PDF2Pic output file not found or inaccessible: ${result.path}`
          );
        }

        // Process with sharp
        const imageBuffer = await sharp(result.path).toBuffer();//Chuyển file png thành buffer
        console.log(
          `Image buffer size for page ${i + 1}: ${imageBuffer.length}`
        );

        const pngUrl = await uploadBufferToLocal(
          imageBuffer,//Chuyển file png thành buffer
          `${file.originalname.split(".")[0]}_page_${i + 1}.png`,//Tạo tên file png
          "image/png"//Loại file png
        );
        console.log(`PNG page ${i + 1} uploaded: ${pngUrl}`);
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
