// services/project.service.ts
import { Item } from "../models/item.model";
import { Project } from "../models/project.model";

export const createProjectService = async (
  userId: string,
  name: string,
  description?: string
) => {
  const project = await Project.create({ name, description, user: userId });
  return project;
};

export const getProjectsByUserService = async (userId: string) => {
  const projects = await Project.find({ user: userId }).sort({ updatedAt: -1 });
  return projects;
};

export const getProjectByIdService = async (id: string, userId: string) => {
  return await Project.findOne({ _id: id, user: userId });
};

export const getItemsByProjectIdService = async (
  projectId: string,
  page: number,
  take: number
): Promise<{
  items: any[]; // Hoặc IItemResponse[]
  totalItems: number;
}> => {
  const skip = (page - 1) * take;

  const [items, totalItems] = await Promise.all([
    Item.find({ project: projectId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(take),
    Item.countDocuments({ project: projectId }),
  ]);

  return { items, totalItems };
};

export const updateProjectService = async (
  id: string,
  userId: string,
  updateData: any
) => {
  return await Project.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: updateData },
    { new: true }
  );
};

export const deleteProjectService = async (id: string, userId: string) => {
  return await Project.findOneAndDelete({ _id: id, user: userId });
};

export const getProjectMetadataService = async (id: string) => {
  const items = await Item.find({ project: id });
  const totalDocuments = items.length;
  const totalPages = items.reduce((sum, item) => sum + (item.pages ?? 0), 0);
  const totalPendingPages = items.reduce(
    (sum, item) => sum + (item.status === "pending" ? item.pages || 0 : 0),
    0
  );

  const totalSuccessfulPages = items.reduce(
    (sum, item) => sum + (item.status === "success" ? item.pages || 0 : 0),
    0
  );
  const totalFailurePages = items.reduce(
    (sum, item) => sum + (item.status === "fail" ? item.pages || 0 : 0),
    0
  );
  return {
    totalDocuments,
    totalPages,
    totalPendingPages,
    totalSuccessfulPages,
    totalFailurePages,
  };
};
