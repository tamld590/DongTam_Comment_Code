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
  const { name, description } = req.body;
  const userId = (req as any).user.id;
  const project = await createProjectService(userId, name, description);
  res.status(201).json(project);
};
// Lấy danh sách project trong dashboard
export const getProjects = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const projects = await getProjectsByUserService(userId);
  res.json(projects);
};
// Lấy thông tin project theo id (tức là 1 project đã được chọn bởi người dùng)
export const getProjectById = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const project = await getProjectByIdService(req.params.id, userId);// tìm kiếm project theo id
  if (!project) return res.status(404).json({ message: "Not found" });
  res.json(project);
};
// Lấy danh sách item theo project id (tức là lấy 1 item trong cái project đã được chọn bởi người dùng)
export const getItemByProjectId = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.id;
    const page = parseInt(req.query.page as string) || 1;
    const take = parseInt(req.query.take as string) || 10;

    const { items, totalItems } = await getItemsByProjectIdService(
      projectId,
      page,
      take
    );

    const totalPages = Math.ceil(totalItems / take); //

    res.json({ items, totalPages }); //
  } catch (error) {
    console.error("Error in getItemByProjectId:", error);
    res.status(500).json({ message: "Server Internal Error" });
  }
};
// Lấy thông tin metadata của project (tức là lấy thông tin metadata của 1 project đã được chọn bởi người dùng)
export const getProjectMetadata = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const metadata = await getProjectMetadataService(id);

    res.status(200).json(metadata);
  } catch {
    res.status(500).json({ message: "Server Internal Error" });
  }
};
// Cập nhật thông tin project (tức là cập nhật mọi thông tin của project đã được chọn bởi người dùng)
export const updateProject = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;// lấy id người dùng
  const updated = await updateProjectService(req.params.id, userId, req.body);// cập nhật thông tin project thông qua id project và id người dùng
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
};
// Xóa project (tức là xóa project đã được chọn bởi người dùng)
export const deleteProject = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;// lấy id người dùng
  const deleted = await deleteProjectService(req.params.id, userId);// xóa project thông qua id project và id người dùng
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted successfully" });
};
