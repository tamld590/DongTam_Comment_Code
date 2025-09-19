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
  getDeletedEntitiesService,
  restoreProjectService,
} from "../services/project.service";
import { Item } from "../models/item.model";
import { Project } from "../models/project.model";
//
export const createProject = async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const userId = (req as any).user.id;
  const project = await createProjectService(userId, name, description);
  res.status(201).json(project);
};

export const getProjects = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const projects = await getProjectsByUserService(userId);
  res.json(projects);
};

export const getProjectById = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const project = await getProjectByIdService(req.params.id, userId);
  if (!project) return res.status(404).json({ message: "Not found" });
  res.json(project);
};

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

export const getProjectMetadata = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const metadata = await getProjectMetadataService(id);

    res.status(200).json(metadata);
  } catch {
    res.status(500).json({ message: "Server Internal Error" });
  }
};
export const updateProject = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const updated = await updateProjectService(req.params.id, userId, req.body);
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
};

export const restoreProject = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const id = req.params.id;
  const restoreProject = await restoreProjectService(id, userId);
  if (!restoreProject) return res.status(404).json({ message: "Store failed" });
  res.json(restoreProject);
};

export const clearTrash = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    await Project.deleteMany({ isDelete: true, user: userId });
    await Item.deleteMany({ isDelete: true, userId: userId });
    return res.json({
      success: true,
      message: "Trash have been cleaned successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const deleted = await deleteProjectService(req.params.id, userId);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    if (deleted.isDelete === true) {
      res.json({ success: true, message: "Move to trash successfully!" });
    } else {
      res.json({ sucess: true, message: "Deleted successfully" });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: (error as Error).message,
    });
  }
};

export const getDeletedEntities = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const page = parseInt(req.query.page as string) || 1;
  const take = parseInt(req.query.take as string) || 10;
  const sort = (req.query.take as string) || "asc";
  const type = (req.query.type as string) || "all";
  try {
    const { entities, totalItems } = await getDeletedEntitiesService(
      userId,
      page,
      take,
      sort,
      type
    );

    return res.status(200).json({
      success: true,
      message: "Success",
      data: {
        entities,
        pagination: {
          totalItems,
          page,
          take,
          totalPages: Math.ceil(totalItems / take),
        },
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: (error as Error).message,
    });
  }
};
