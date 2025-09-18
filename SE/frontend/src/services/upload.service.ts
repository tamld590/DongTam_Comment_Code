import api from "@/lib/axios";
import { IUploadResponse } from "@/types/item";
// Logic service cho upload file
export const uploadFileService = async (
  file: File
): Promise<IUploadResponse> => {
  const formData = new FormData();// Tạo form data
  formData.append("file", file);// Thêm file vào form data
  const response = await api.post("/upload", formData);// Gọi API upload file
  return response.data;// Trả về thông tin file đã upload
};
