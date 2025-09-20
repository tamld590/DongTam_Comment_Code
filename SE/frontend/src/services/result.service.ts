/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/lib/axios";
// Logic xử lý endpoint API
// Định nghĩa service cho result
export const ResultService = {
  updateUser: async ({
    id,
    name,
    value,
  }: {
    id: string;
    name: string;
    value: any;
  }): Promise<any> => {
    const response = await api.put(`/result/${id}`, { name, value });//Gửi API request cập nhật result bằng id rồi trả về response
    return response.data;//Trả về response data
  },
};
