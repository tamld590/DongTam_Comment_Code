import api from "@/lib/axios";
import { IItemResponse, IResponseItemData } from "@/types/item";
import { IResultResponse } from "@/types/result";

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
  );//Gọi API lấy danh sách item theo project id
  return response.data;//Trả về danh sách item theo project id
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
  });//Gọi API tạo item

  return response.data;//Trả về thông tin item đã tạo
};
// Lấy item theo id
export const getItemById = async (id: string): Promise<IItemResponse> => {
  const response = await api.get(`/item/${id}`);//Gọi API lấy item theo id
  return response.data;//Trả về thông tin item
};
// Xóa item theo id
export const deleteItemById = async (id: string): Promise<string> => {
  const response = await api.delete(`/item/${id}`);//Gọi API xóa item theo id
  return response.data;//Trả về thông tin item đã xóa
};
// Lấy result theo item id
export const getResultByItemId = async (
  id: string,
  page: number
): Promise<IResultResponse[]> => {
  const response = await api.get(`/item/${id}/result?page=${page}`);//Gọi API lấy danh sách result theo item id
  return response.data;//Trả về danh sách result theo item id
};
