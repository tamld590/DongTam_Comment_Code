// controllers/project.controller.ts
import { Request, Response } from "express";
import {
  createProjectService,
  deleteProjectService,
  getProjectByIdService,
  getProjectsByUserService,
  updateProjectService,
  getItemsByProjectIdService,
  getProjectMetadataService,
} from "../services/project.service";
// Tạo project trong dashboard
export const createProject = async (req: Request, res: Response) => {
  const { name, description } = req.body;//lấy thông tin
  const userId = (req as any).user.id;//lấy id người dùng
  const project = await createProjectService(userId, name, description);//gọi service tạo project
  res.status(201).json(project);//trả về kết quả
};
// Lấy danh sách project trong dashboard
export const getProjects = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;//lấy id người dùng
  const projects = await getProjectsByUserService(userId);//gọi service lấy danh sách project
  res.json(projects);//trả về kết quả
};
// Lấy thông tin project theo id (tức là 1 project đã được chọn bởi người dùng)
export const getProjectById = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;//lấy id người dùng
  const project = await getProjectByIdService(req.params.id, userId);// tìm kiếm project theo id
  if (!project) return res.status(404).json({ message: "Not found" });//trả về kết quả
  res.json(project);//trả về kết quả
};
// Lấy danh sách item theo project id (tức là lấy 1 item trong cái project đã được chọn bởi người dùng)
export const getItemByProjectId = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.id;// lấy id project
    const page = parseInt(req.query.page as string) || 1;// lấy page
    const take = parseInt(req.query.take as string) || 10;// lấy số lượng item trong 1 trang

    const { items, totalItems } = await getItemsByProjectIdService(
      projectId,
      page,
      take
    );

    const totalPages = Math.ceil(totalItems / take);// tính tổng số trang

    res.json({ items, totalPages });// trả về danh sách item và tổng số trang
  } catch (error) {
    console.error("Error in getItemByProjectId:", error);//in ra lỗi
    res.status(500).json({ message: "Server Internal Error" });// trả về lỗi
  }
};
// Lấy thông tin metadata của project (tức là lấy thông tin metadata của 1 project đã được chọn bởi người dùng)
export const getProjectMetadata = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;// lấy id project
    const metadata = await getProjectMetadataService(id);// tìm kiếm metadata của project

    res.status(200).json(metadata);// trả về metadata
  } catch {
    res.status(500).json({ message: "Server Internal Error" });// trả về lỗi
  }
};
// Cập nhật thông tin project (tức là cập nhật mọi thông tin của project đã được chọn bởi người dùng)
export const updateProject = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;// lấy id người dùng
  const updated = await updateProjectService(req.params.id, userId, req.body);// cập nhật thông tin project thông qua id project và id người dùng
  if (!updated) return res.status(404).json({ message: "Not found" });// trả về lỗi
  res.json(updated);// trả về thông tin project đã được cập nhật
};
// Xóa project (tức là xóa project đã được chọn bởi người dùng)
export const deleteProject = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;// lấy id người dùng
  const deleted = await deleteProjectService(req.params.id, userId);// xóa project thông qua id project và id người dùng
  if (!deleted) return res.status(404).json({ message: "Not found" });// trả về lỗi
  res.json({ message: "Deleted successfully" });// trả về thông tin project đã được xóa
};
