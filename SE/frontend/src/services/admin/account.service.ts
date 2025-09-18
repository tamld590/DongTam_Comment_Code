import api from "@/lib/axios";
import { IAccountResponse } from "@/types/user";

const PREFIX = "/admin";

export const getAccountUser = async ({
  take,
  page,
}: {
  take: number;
  page: number;
}): Promise<IAccountResponse> => {
  const response = await api.get(
    `${PREFIX}/accounts?page=${page}&take=${take}`
  );
  return response.data;
};
