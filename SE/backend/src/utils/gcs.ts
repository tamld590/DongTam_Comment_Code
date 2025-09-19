import path from "path";
import fs from "fs";
import { promisify } from "util";
import { v4 as uuidv4 } from "uuid";

const writeFileAsync = promisify(fs.writeFile);

export const uploadBufferToLocal = async (
  buffer: Buffer,
  originalName: string,
  mimeType: string
): Promise<string> => {
  try {
    if (!buffer || buffer.length === 0) {
      throw new Error("Buffer is empty or invalid");
    }

    const ext = path.extname(originalName).toLowerCase();
    let folder = ext === ".png" ? "png" : ext === ".pdf" ? "pdfs" : "others";

    const folderPath = path.join(process.cwd(), "public", folder);
    if (!fs.existsSync(folderPath)) {
      console.log(`Creating directory: ${folderPath}`);
      fs.mkdirSync(folderPath, { recursive: true });
    }

    const filename = `${uuidv4()}${ext}`;
    const filePath = path.join(folderPath, filename);

    console.log(`Writing file to: ${filePath}, buffer size: ${buffer.length}`);
    await writeFileAsync(filePath, buffer);
    console.log("Saved file at:", filePath);

    const fileUrl = `http://localhost:5000/static/${folder}/${filename}`;
    return fileUrl;
  } catch (error) {
    console.error("Error in uploadBufferToLocal:", error);
    throw error;
  }
};