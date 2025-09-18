import api from "@/lib/axios";
import { IUserResponse, IUserUpdateRequest } from "@/types/user";

export const UserService = {
  getUserAccount: async (): Promise<IUserResponse> => {
    const response = await api.get("/me");
    return response.data;
  },
  updateUser: async ({
    userId,
    avatar,
    name,
    password,
  }: IUserUpdateRequest): Promise<any> => {
    const response = await api.put(`/me/${userId}`, { avatar, name, password });
    return response.data;
  },
};
