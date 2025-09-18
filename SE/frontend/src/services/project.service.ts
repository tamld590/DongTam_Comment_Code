import api from "@/lib/axios";
import { Metadata } from "@/types/item";
import { IProject } from "@/types/project";

export const getProjectById = async (): Promise<IProject[]> => {
  const response = await api.get("/project");
  return response.data;
};

export const deleteProjectById = async (id: string): Promise<string> => {
  const response = await api.delete(`/project/${id}`);
  return response.data;
};

export const getProjectMetadata = async (id: string): Promise<Metadata> => {
  const response = await api.get(`/project/${id}/metadata`);
  return response.data;
};
