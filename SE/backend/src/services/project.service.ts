// services/project.service.ts
import { Item } from "../models/item.model";
import { Project } from "../models/project.model";

/**
 * Tạo một dự án mới
 * @param userId - ID của người dùng tạo dự án
 * @param name - Tên dự án
 * @param description - Mô tả dự án (tùy chọn)
 * @returns Đối tượng dự án đã tạo
 */
export const createProjectService = async (
  userId: string,
  name: string,
  description?: string
) => {
  const project = await Project.create({ name, description, user: userId });//Tạo dự án mới
  return project;
};

/**
 * Lấy danh sách dự án của người dùng
 * @param userId - ID của người dùng
 * @returns Mảng các dự án chưa bị xóa, sắp xếp theo thời gian cập nhật mới nhất
 */
export const getProjectsByUserService = async (userId: string) => {
  const projects = await Project.find({ user: userId, isDelete: false }).sort({
    updatedAt: -1,
  });//Lấy danh sách dự án của người dùng
  return projects;
};

/**
 * Lấy thông tin chi tiết của một dự án
 * @param id - ID của dự án
 * @param userId - ID của người dùng (để xác thực quyền truy cập)
 * @returns Thông tin chi tiết của dự án nếu tìm thấy, ngược lại trả về null
 */
export const getProjectByIdService = async (id: string, userId: string) => {
  return await Project.findOne({ _id: id, user: userId });//Lấy thông tin chi tiết của một dự án dùng ID và ID người dùng
};

/**
 * Lấy danh sách các mục (items) trong một dự án với phân trang
 * @param projectId - ID của dự án
 * @param page - Số trang hiện tại
 * @param take - Số lượng mục trên mỗi trang
 * @returns Đối tượng chứa danh sách các mục và tổng số mục
 */
export const getItemsByProjectIdService = async (
  projectId: string,
  page: number,
  take: number
): Promise<{
  items: any[]; // Hoặc IItemResponse[]
  totalItems: number;
}> => {
  const skip = (page - 1) * take;//Tính số lượng item cần bỏ qua của trang trước để lấy trang hiện tại

  // Thực hiện song song việc lấy danh sách mục và đếm tổng số mục
  const [items, totalItems] = await Promise.all([
    Item.find({ project: projectId, isDelete: false })
      .sort({ createdAt: -1 })//Sắp xếp theo thời gian tạo mới nhất
      .skip(skip)//Bỏ qua số lượng item của trang trước
      .limit(take),//Giới hạn số lượng item trên mỗi trang
    Item.countDocuments({ project: projectId }),
  ]);//Lấy danh sách các mục trong một dự án với phân trang

  return { items, totalItems };//Trả về danh sách các mục và tổng số mục
};

/**
 * Cập nhật thông tin dự án
 * @param id - ID của dự án cần cập nhật
 * @param userId - ID của người dùng (để xác thực quyền)
 * @param updateData - Đối tượng chứa dữ liệu cần cập nhật
 * @returns Thông tin dự án sau khi đã cập nhật
 */
export const updateProjectService = async (
  id: string,
  userId: string,
  updateData: any
) => {
  return await Project.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: updateData },
    { new: true }
  );//Cập nhật thông tin dự án
};

/**
 * Khôi phục dự án đã xóa (đánh dấu là chưa xóa)
 * @param id - ID của dự án cần khôi phục
 * @param userId - ID của người dùng (để xác thực quyền)
 * @returns Thông tin dự án sau khi đã cập nhật
 */
export const restoreProjectService = async (id: string, userId: string) => {
  return await Project.findOneAndUpdate(
    { _id: id, user: userId },//Tìm dự án theo ID và ID người dùng
    { $set: { isDelete: false } },//Đánh dấu là chưa xóa
    { new: true }
  );//Khôi phục dự án đã xóa
};

/**
 * Xóa dự án (đánh dấu đã xóa hoặc xóa vĩnh viễn)
 * @param id - ID của dự án cần xóa
 * @param userId - ID của người dùng (để xác thực quyền)
 * @returns Thông tin dự án sau khi xử lý
 */
export const deleteProjectService = async (id: string, userId: string) => {
  const project = await Project.findOne({ _id: id, user: userId }).lean();
  if (!project?.isDelete) {
    // Nếu chưa đánh dấu xóa, thì đánh dấu là đã xóa
    return await Project.findOneAndUpdate(
      { _id: id, user: userId },//Tìm dự án theo ID và ID người dùng
      { $set: { isDelete: true, deleteDate: new Date() } },//Đánh dấu là đã xóa
      { new: true }
    );
  }
  // Nếu đã đánh dấu xóa, thì xóa vĩnh viễn
  return await Project.findOneAndDelete({ _id: id, user: userId });//Xóa vĩnh viễn dự án
};

/**
 * Lấy thông tin thống kê về dự án
 * @param id - ID của dự án
 * @returns Đối tượng chứa các thông tin thống kê về tài liệu và số trang
 */
export const getProjectMetadataService = async (id: string) => {
  // Lấy tất cả các mục trong dự án chưa bị xóa
  const items = await Item.find({ project: id, isDelete: false });//Lấy tất cả các mục trong dự án chưa bị xóa  
  
  // Tính toán các thống kê
  const totalDocuments = items.length;//Tổng số tài liệu
  const totalPages = items.reduce((sum, item) => sum + (item.pages ?? 0), 0);//Tổng số trang
  const totalPendingPages = items.reduce(
    (sum, item) => sum + (item.status === "pending" ? item.pages || 0 : 0),
    0
  );//Tổng số trang đang chờ

  const totalSuccessfulPages = items.reduce(
    (sum, item) => sum + (item.status === "success" ? item.pages || 0 : 0),
    0
  );//Tổng số trang thành công
  const totalFailurePages = items.reduce(
    (sum, item) => sum + (item.status === "fail" ? item.pages || 0 : 0),
    0
  );//Tổng số trang thất bại
  
  return {
    totalDocuments,
    totalPages,
    totalPendingPages,
    totalSuccessfulPages,
    totalFailurePages,
  };
};

/**
 * Xóa vĩnh viễn tất cả các dự án đã được đánh dấu xóa
 * @param userId - ID của người dùng (để xác thực quyền)
 */
export const clearTashService = async (userId: string) => {
  await Project.deleteMany({ isDelete: true, user: userId });//Xóa vĩnh viễn tất cả các dự án đã được đánh dấu xóa
};

/**
 * Lấy danh sách các thực thể đã xóa (dự án hoặc mục)
 * @param userId - ID của người dùng
 * @param page - Số trang hiện tại
 * @param take - Số lượng thực thể trên mỗi trang
 * @param sort - Thứ tự sắp xếp ('asc' hoặc 'desc')
 * @param type - Loại thực thể cần lấy ('project', 'item' hoặc bất kỳ để lấy tất cả)
 * @returns Đối tượng chứa danh sách các thực thể đã xóa và tổng số lượng
 */
export const getDeletedEntitiesService = async (
  userId: string,
  page: number,
  take: number,
  sort: string,
  type: string
) => {
  // Lấy danh sách các dự án đã xóa
  const deletedProjects = await Project.find(
    { isDelete: true, user: userId },//Tìm các dự án đã xóa
    { _id: 1, name: 1, deleteDate: 1 }
  ).lean();//Lấy thông tin dự án

  // Ánh xạ lại thông tin dự án
  const mappedProjects = deletedProjects.map((p) => {
    return {
      _id: p._id,
      name: p.name,
      deleteDate: p.deleteDate,
      type: "project",
    };
  });//Ánh xạ lại thông tin dự án đã xóa để trả về

  // Lấy danh sách các mục đã xóa
  const deletedItems = await Item.find(
    { isDelete: true, userId },
    { _id: 1, fileName: 1, deleteDate: 1, project: 1 }
  ).lean();//Lấy thông tin mục

  // Ánh xạ lại thông tin mục
  const mappedItems = deletedItems.map((i) => {
    return {
      _id: i._id,
      name: i.fileName,
      deleteDate: i.deleteDate,
      type: "item",
    };
  });//Ánh xạ lại thông tin mục item đã xóa để trả về

  // Kết hợp kết quả dựa trên loại được chỉ định
  let combined = [];
  if (type === "project") {
    combined = [...mappedProjects];
  } else if (type === "item") {
    combined = [...mappedItems];
  } else {
    combined = [...mappedProjects, ...mappedItems];
  }

  // Sắp xếp kết quả theo thời gian xóa
  combined.sort((a, b) => {
    const diff =
      new Date(a.deleteDate!).getTime() - new Date(b.deleteDate!).getTime();//Tính sự khác biệt giữa hai thời gian
    return sort === "asc" ? -diff : diff;
  });

  // Phân trang kết quả
  const totalItems = combined.length;//Tổng số lượng thực thể
  const paginated = combined.slice((page - 1) * take, page * take);//Phân trang kết quả

  return { entities: paginated, totalItems };//Trả về kết quả
};
