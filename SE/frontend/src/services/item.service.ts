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
  );
  return response.data;
};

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
  });

  return response.data;
};

export const getItemById = async (id: string): Promise<IItemResponse> => {
  const response = await api.get(`/item/${id}`);
  return response.data;
};

export const deleteItemById = async (id: string): Promise<string> => {
  const response = await api.delete(`/item/${id}`);
  return response.data;
};

export const getResultByItemId = async (
  id?: string,
  page?: number
): Promise<IResultResponse[]> => {
  const response = await api.get(`/item/${id}/result?page=${page}`);
  return response.data;
};
