/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/lib/axios";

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
    const response = await api.put(`/result/${id}`, { name, value });
    return response.data;
  },
};
