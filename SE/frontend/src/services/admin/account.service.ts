import api from "@/lib/axios";
import { IAccountResponse } from "@/types/user";
//Gọi tiền tố
const PREFIX = "/admin";
// Lấy danh sách tài khoản
export const getAccountUser = async ({
  take,
  page,
}: {
  take: number;
  page: number;
}): Promise<IAccountResponse> => {
  const response = await api.get(
    `${PREFIX}/accounts?page=${page}&take=${take}`
  );//Gọi API lấy danh sách tài khoản
  return response.data;//Trả về danh sách tài khoản
};
