import api from "@/lib/axios";
import {
  IAccountAndProject,
  IProjectStatus,
  IStatistic,
  ITopUserStorage,
} from "@/types/dashboard";

const PREFIX = "/admin";//Định nghĩa prefix cho endpoint API

export const getStatistic = async (): Promise<IStatistic> => {
  const response = await api.get(`${PREFIX}/statistic`);//Gửi API request lấy statistic rồi trả về response
  return response.data;//Trả về response data
};

export const getAccountAndProject = async (
  days: string //days(ngày)
): Promise<IAccountAndProject[]> => {
  const response = await api.get(`${PREFIX}/account_and_project?days=${days}`);//Gửi API request lấy account and project bằng days(ngày) rồi trả về response
  return response.data;//Trả về response data
};

export const getProjectStatus = async (
  range: string //range(khoảng thời gian)
): Promise<IProjectStatus[]> => {
  const response = await api.get(`${PREFIX}/project/status?range=${range}`);//Gửi API request lấy project status bằng range(khoảng thời gian) rồi trả về response
  return response.data;//Trả về response data
};

export const getUserTopStorage = async (): Promise<ITopUserStorage[]> => {
  const response = await api.get(`${PREFIX}/accounts/top-storage`);//Gửi API request lấy user top storage rồi trả về response
  console.log(response.data);//In ra response data lên console
  return response.data;//Trả về response data
};
