import { Router } from "express";
import { asyncHandler } from "../../helpers/auth.helper";
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  getItemByProjectId,
  updateProject,
  getProjectMetadata,
  getDeletedEntities,
  restoreProject,
  clearTrash,
} from "../../controllers/project.controller";
import { authenticate } from "../../middlewares/auth.middleware";
// Xử lý các route liên quan đến project
const projectRouter = Router();

projectRouter.use(authenticate);//Áp dụng middleware authentication cho tất cả các route của project

projectRouter.post("/project", asyncHandler(createProject));//Route tạo project
projectRouter.get("/project", asyncHandler(getProjects));//Route lấy danh sách project
projectRouter.get("/project/trash", asyncHandler(getDeletedEntities));//Route lấy danh sách các project (thực thể project) đã xóa
projectRouter.get("/project/:id/item", asyncHandler(getItemByProjectId));//Route lấy danh sách item thuộc project thông qua id project
projectRouter.get("/project/:id", asyncHandler(getProjectById));//Route lấy thông tin project thông qua id
projectRouter.get("/project/:id/metadata", asyncHandler(getProjectMetadata));//Route lấy thông tin của project thông qua id
projectRouter.put("/project/:id", asyncHandler(updateProject));//Route cập nhật thông tin project thông qua id
projectRouter.delete("/project/trash", asyncHandler(clearTrash));//Route xóa tất cả các project lẫn item(kể cả thực thể project) đã xóa
projectRouter.delete("/project/:id", asyncHandler(deleteProject));//Route xóa project thông qua id
projectRouter.put("/project/restore/:id", asyncHandler(restoreProject));//Route khôi phục project đã xóa thông qua id
export default projectRouter;
