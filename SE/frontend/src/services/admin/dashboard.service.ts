import api from "@/lib/axios";
import {
  IAccountAndProject,
  IProjectStatus,
  IStatistic,
  ITopUserStorage,
} from "@/types/dashboard";

const PREFIX = "/admin";

export const getStatistic = async (): Promise<IStatistic> => {
  const response = await api.get(`${PREFIX}/statistic`);
  return response.data;
};

export const getAccountAndProject = async (
  days: string
): Promise<IAccountAndProject[]> => {
  const response = await api.get(`${PREFIX}/account_and_project?days=${days}`);
  return response.data;
};

export const getProjectStatus = async (
  range: string
): Promise<IProjectStatus[]> => {
  const response = await api.get(`${PREFIX}/project/status?range=${range}`);
  return response.data;
};

export const getUserTopStorage = async (): Promise<ITopUserStorage[]> => {
  const response = await api.get(`${PREFIX}/accounts/top-storage`);
  console.log(response.data);
  return response.data;
};
