import { Request, Response, NextFunction } from "express";
import { uploadBufferToLocal } from "../utils/gcs";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import fileType from "file-type";
import { fromBuffer } from "pdf2pic";
import fs from "fs/promises";
import path from "path";

export const uploadFile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const file = (req as any).file;
    if (!file) return res.status(400).json({ message: "File is required" });

    const type = await fileType.fileTypeFromBuffer(file.buffer);

    let pdfUrl: string = "";
    let imageUrls: string[] = [];
    let pages = 1;

    // CASE 1: IMAGE
    if (type?.mime.startsWith("image/")) {
      const image = sharp(file.buffer);
      const { width = 600, height = 800 } = await image.metadata();

      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([width, height]);

      const imageBytes = await image.png().toBuffer();
      const embedImage = await pdfDoc.embedPng(imageBytes);

      page.drawImage(embedImage, { x: 0, y: 0, width, height });

      const pdfBytes = await pdfDoc.save();

      // Upload PDF
      pdfUrl = await uploadBufferToLocal(
        Buffer.from(pdfBytes),
        `${file.originalname.split(".")[0]}.pdf`,
        "application/pdf"
      );

      // Upload PNG
      const pngUrl = await uploadBufferToLocal(
        imageBytes,
        `${file.originalname.split(".")[0]}.png`,
        "image/png"
      );
      imageUrls.push(pngUrl);
    }

    // CASE 2: PDF
    else if (type?.mime === "application/pdf") {
      const originalPdf = await PDFDocument.load(file.buffer);
      const totalPages = originalPdf.getPageCount();
      pages = totalPages;
      console.log("flag 1: PDF loaded, pages:", totalPages);

      // Upload original PDF
      pdfUrl = await uploadBufferToLocal(
        file.buffer,
        file.originalname,
        "application/pdf"
      );
      console.log("flag 2: Original PDF uploaded:", pdfUrl);

      // Create custom temporary directory
      const tempDir = path.join(process.cwd(), "tmp");
      await fs.mkdir(tempDir, { recursive: true });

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
        console.log(`Converting page ${i + 1}...`);
        const result = await convert(i + 1);
        console.log(`PDF2Pic output path for page ${i + 1}: ${result.path}`);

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
        const imageBuffer = await sharp(result.path).toBuffer();
        console.log(
          `Image buffer size for page ${i + 1}: ${imageBuffer.length}`
        );

        const pngUrl = await uploadBufferToLocal(
          imageBuffer,
          `${file.originalname.split(".")[0]}_page_${i + 1}.png`,
          "image/png"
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
