import api from "@/lib/axios";
import { IAccountResponse } from "@/types/user";

const PREFIX = "/admin";//Định nghĩa prefix cho endpoint API
// Logic xử lý endpoint API
// Định nghĩa service cho account
export const getAccountUser = async ({
  take,
  page,
}: {
  take: number;
  page: number;
}): Promise<IAccountResponse> => {
  const response = await api.get(
    `${PREFIX}/accounts?page=${page}&take=${take}`
  );//Gửi API request lấy account bằng take(số lượng item trong 1 trang) và page(trang) rồi trả về response
  return response.data;//Trả về response data
};
