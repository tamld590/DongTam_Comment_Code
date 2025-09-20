// Import axios
import api from "@/lib/axios";
import { IItemResponse, IResponseItemData } from "@/types/item";
import { IResultResponse } from "@/types/result";

// Logic xử lý endpoint API
// Định nghĩa service cho item
export const getItemsByProjectId = async ({
  id,
  page,
  take,
}: {
  id: string;
  page: number;
  take: number;
}): Promise<IResponseItemData> => {
  const response = await api.get(
    `/project/${id}/item?page=${page}&take=${take}`
  );//Gửi API request lấy items bằng project id rồi trả về response
  return response.data;
};

// Tạo item
export const createItem = async ({
  projectId,
  fileUrl,
  imageUrls,
  name,
  pages,
  size,
}: {
  projectId: string;
  fileUrl: string;
  imageUrls: string[];
  name: string;
  pages: number;
  size: number;
}): Promise<IItemResponse> => {
  const response = await api.post(`/item`, {
    projectId,
    fileUrl,
    imageUrls,
    name,
    pages,
    size,
  });//Gửi API request tạo item rồi trả về response

  return response.data;
};

// Lấy item theo id
export const getItemById = async (id: string): Promise<IItemResponse> => {
  const response = await api.get(`/item/${id}`);//Gửi API request lấy thông tin item bằng id rồi trả về response
  return response.data;//Trả về response data
};

// Xóa item theo id
export const deleteItemById = async (id: string): Promise<string> => {
  const response = await api.delete(`/item/${id}`);//Gửi API request xóa item bằng id rồi trả về response
  return response.data;//Trả về response data
};

// Lấy result theo item id
export const getResultByItemId = async (
  id?: string,
  page?: number
): Promise<IResultResponse[]> => {
  const response = await api.get(`/item/${id}/result?page=${page}`);//Gửi API request lấy result bằng item id rồi trả về response
  return response.data;//Trả về response data
};
