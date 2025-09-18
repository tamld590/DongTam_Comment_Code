// services/project.service.ts
import { Item } from "../models/item.model";
import { Project } from "../models/project.model";
// Xử lý logic tạo project
export const createProjectService = async (
  userId: string,// id người dùng
  name: string,// tên project
  description?: string// mô tả project
) => {
  const project = await Project.create({ name, description, user: userId });// Logic tạo project
  return project;// trả về project
};
// Xử lý logic lấy project theo user
export const getProjectsByUserService = async (userId: string) => {
  const projects = await Project.find({ user: userId }).sort({ updatedAt: -1 });// Logic tìm kiếm project theo user
  return projects;// trả về project
};
// Xử lý logic lấy project theo id
export const getProjectByIdService = async (id: string, userId: string) => {
  return await Project.findOne({ _id: id, user: userId });// Logic tìm kiếm project theo id và id của người dùng
};
// Xử lý logic lấy item theo project id
export const getItemsByProjectIdService = async (
  projectId: string,// id project
  page: number,// trang
  take: number// số lượng item
): Promise<{
  items: any[]; // Hoặc IItemResponse[]
  totalItems: number;
}> => {
  const skip = (page - 1) * take;// Logic tính số lượng item cần bỏ qua (cơ chế phân trang) 
  // (vd: page = 1, take = 10 thì skip = 0 còn page = 2, take = 10 thì skip = 10 trang đầu)

  const [items, totalItems] = await Promise.all([
    Item.find({ project: projectId })
      .sort({ createdAt: -1 })// Logic sắp xếp item theo thời gian tạo
      .skip(skip)// Logic bỏ qua số lượng item đã được lấy 
      .limit(take),// Logic giới hạn số lượng item được lấy (take = 10 thì số item của trang là 10 items)
    Item.countDocuments({ project: projectId }),// Logic đếm số lượng item
  ]);

  return { items, totalItems };// Logic trả về item
};
// Xử lý logic cập nhật project
export const updateProjectService = async (
  id: string,// id project
  userId: string,// id người dùng
  updateData: any// thông tin cập nhật
) => {
  return await Project.findOneAndUpdate(  // Logic cập nhật project
    { _id: id, user: userId },
    { $set: updateData },
    { new: true }
  );// Logic trả về project đã được cập nhật
};
// Xử lý logic xóa project
export const deleteProjectService = async (id: string, userId: string) => {
  return await Project.findOneAndDelete({ _id: id, user: userId });// Logic xóa project
};
// Xử lý logic lấy thông tin của project
export const getProjectMetadataService = async (id: string) => {
  const items = await Item.find({ project: id });// Logic tìm kiếm item theo project id
  const totalDocuments = items.length;// Logic đếm số lượng item
  const totalPages = items.reduce((sum, item) => sum + (item.pages ?? 0), 0);// Logic tính tổng số lượng page
  const totalPendingPages = items.reduce(
    (sum, item) => sum + (item.status === "pending" ? item.pages || 0 : 0),
    0
  );// Logic tính tổng số lượng page đang chờ

  const totalSuccessfulPages = items.reduce(
    (sum, item) => sum + (item.status === "success" ? item.pages || 0 : 0),
    0
  );// Logic tính tổng số lượng page thành công
  const totalFailurePages = items.reduce(
    (sum, item) => sum + (item.status === "fail" ? item.pages || 0 : 0),
    0
  );// Logic tính tổng số lượng page thất bại
  return {
    totalDocuments,
    totalPages,
    totalPendingPages,
    totalSuccessfulPages,
    totalFailurePages,
  };// Logic trả về thông tin của project bao gồm (số lượng document, số lượng page, số lượng page đang chờ, số lượng page thành công, số lượng page thất bại)
};
