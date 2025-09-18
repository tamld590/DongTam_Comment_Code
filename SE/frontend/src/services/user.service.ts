import api from "@/lib/axios";
import { IUserResponse, IUserUpdateRequest } from "@/types/user";
// Logic service cho người dùng
export const UserService = {
  // Lấy thông tin người dùng
  getUserAccount: async (): Promise<IUserResponse> => {
    const response = await api.get("/me");//Gọi API lấy thông tin người dùng
    return response.data;//Trả về thông tin người dùng
  },
  // Cập nhật thông tin người dùng
  updateUser: async ({
    userId,
    avatar,
    name,
    password,
  }: IUserUpdateRequest): Promise<any> => {
    const response = await api.put(`/me/${userId}`, { avatar, name, password });//Gọi API cập nhật thông tin người dùng
    return response.data;//Trả về thông tin người dùng đã cập nhật
  },
};
