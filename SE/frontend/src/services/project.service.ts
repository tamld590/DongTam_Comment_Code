import api from "@/lib/axios";
import { Metadata } from "@/types/item";
import { IProject } from "@/types/project";
// Logic service cho project
// Lấy danh sách project
export const getProjectById = async (): Promise<IProject[]> => {
  const response = await api.get("/project");//Gọi API lấy danh sách project
  return response.data;//Trả về danh sách project
};
// Xóa project theo id
export const deleteProjectById = async (id: string): Promise<string> => {
  const response = await api.delete(`/project/${id}`);//Gọi API xóa project theo id
  return response.data;//Trả về thông tin project đã xóa
};
// Lấy metadata của project
export const getProjectMetadata = async (id: string): Promise<Metadata> => {
  const response = await api.get(`/project/${id}/metadata`);//Gọi API lấy metadata của project
  return response.data;//Trả về metadata của project
};
// Tạo project
export const createProject = async (name: string): Promise<IProject> => {
  const response = await api.post(`/project`, { name });//Gọi API tạo project
  return response.data;//Trả về thông tin project đã tạo
};
// Lấy project theo name
export const getProjectByName = async (name: string): Promise<IProject> => {
  const response = await api.get(`/project?name=${name}`);//Gọi API lấy project theo name
  return response.data;//Trả về thông tin project
};
