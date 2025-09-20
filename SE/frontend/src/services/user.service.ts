// Import axios
import api from "@/lib/axios";
import { IUserResponse, IUserUpdateRequest } from "@/types/user";

// Định nghĩa service cho user
export const UserService = {
  // Lấy thông tin tài khoản của người dùng
  getUserAccount: async (): Promise<IUserResponse> => {
    const response = await api.get("/me");
    return response.data;
  },
  // Cập nhật thông tin tài khoản của người dùng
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
