import api from "@/lib/axios";
import { IUploadResponse } from "@/types/item";

export const uploadFileService = async (
  file: File
): Promise<IUploadResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post("/upload", formData);
  return response.data;
};
