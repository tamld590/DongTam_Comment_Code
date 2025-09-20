// Import axios
import api from "@/lib/axios";
import { IUploadResponse } from "@/types/item";

// Định nghĩa service cho upload
export const uploadFileService = async (
  file: File
): Promise<IUploadResponse> => {
  const formData = new FormData();//Tạo formData
  formData.append("file", file);//Thêm file vào formData
  const response = await api.post("/upload", formData);//Gửi API request upload rồi trả về response
  return response.data;//Trả về response data
};
