// Import axios
import api from "@/lib/axios";
import { IItemResponse, IReponseItemStorage, IResponseItemData } from "@/types/item";
import { IGetTrashItem } from "@/types/shared";
// Logic xử lý endpoint API
// Định nghĩa service cho shared
export const SharedService = {
  // Lấy thung rác
  getTrash: async (
    type?: string,
    sort?: string,
    take?: number,
    page?: number
  ): Promise<IGetTrashItem> => {
    const response = await api.get(
      `/project/trash?type=${type}&sort=${sort}&take=${take}&page=${page}`
    );//Gửi API request get trash rồi trả về response
    return response.data;
  },

  // Xóa thung rác
  deleteTrash: async (): Promise<boolean> => {
    const response = await api.delete("/project/trash");//Gửi API request delete trash rồi trả về response
    return response.data;
  },
  
  // Khôi phục item trong thung rác
  restoreTrashItem: async (id: string, type: string): Promise<boolean> => {
    const response = await api.put(`/${type}/restore/${id}`);//Gửi API request restore trash item rồi trả về response
    return response.data;
  },

  // Lấy storage item
  getItemStorage: async (
    sort: string,
    type: string
  ): Promise<IReponseItemStorage> => {
    const response = await api.get(`/item/storage?sort=${sort}&type=${type}`);//Gửi API request get item storage rồi trả về response
    return response.data;
  },
};
