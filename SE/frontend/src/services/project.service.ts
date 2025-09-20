import api from "@/lib/axios";
import { Metadata } from "@/types/item";
import { IProject } from "@/types/project";
// Logic xử lý endpoint API
// Định nghĩa service cho project 
export const getProjectById = async (id?: string): Promise<IProject[]> => {
  let response;
  if (id === undefined) {
    console.log(id);//In ra id
    response = await api.get("/project");//Gửi API request lấy tất cả project rồi trả về response
  } else {
    console.log(id);//In ra id
    response = await api.get(`/admin/project/${id}`);//Gửi API request lấy project bằng id rồi trả về response
  }
  return response.data;
};

export const deleteProjectById = async (id: string): Promise<string> => {
  const response = await api.delete(`/project/${id}`);//Gửi API request xóa project bằng id rồi trả về response
  return response.data;
};

export const getProjectMetadata = async (id: string): Promise<Metadata> => {
  const response = await api.get(`/project/${id}/metadata`);//Gửi API request lấy metadata của project bằng id rồi trả về response
  return response.data;
};
