import api from "@/lib/axios";
import { IItemResponse, IReponseItemStorage, IResponseItemData } from "@/types/item";
import { IGetTrashItem } from "@/types/shared";

export const SharedService = {
  getTrash: async (
    type?: string,
    sort?: string,
    take?: number,
    page?: number
  ): Promise<IGetTrashItem> => {
    const response = await api.get(
      `/project/trash?type=${type}&sort=${sort}&take=${take}&page=${page}`
    );
    return response.data.data;
  },

  deleteTrash: async (): Promise<boolean> => {
    const response = await api.delete("/project/trash");
    return response.data;
  },
  
  restoreTrashItem: async (id: string, type: string): Promise<boolean> => {
    const response = await api.put(`/${type}/restore/${id}`);
    return response.data;
  },

  getItemStorage: async (
    sort: string,
    type: string
  ): Promise<IReponseItemStorage> => {
    const response = await api.get(`/item/storage?sort=${sort}&type=${type}`);
    return response.data;
  },
};
