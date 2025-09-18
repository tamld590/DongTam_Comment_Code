// eslint-disable @typescript-eslint/no-explicit-any
import api from "@/lib/axios";
// Logic service cho result
export const ResultService = {
  // Cập nhật thông tin result
  updateUser: async ({
    id,
    name,
    value,
  }: {
    id: string;
    name: string;
    value: any;
  }): Promise<any> => {
    const response = await api.put(`/result/${id}`, { name, value });//Gọi API cập nhật thông tin result
    return response.data;//Trả về thông tin result đã cập nhật
  },
};
