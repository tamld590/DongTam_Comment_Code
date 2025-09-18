import { Router } from "express";
import { asyncHandler } from "../../helpers/auth.helper";
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  getItemByProjectId,
  updateProject,
  getProjectMetadata
} from "../../controllers/project.controller";
import { authenticate } from "../../middlewares/auth.middleware";

const projectRouter = Router();// router project
// middleware xác thực người dùng
projectRouter.use(authenticate);
// route tạo project xử lý bất đồng bộ
projectRouter.post("/project", asyncHandler(createProject));
// route lấy project xử lý bất đồng bộ
projectRouter.get("/project", asyncHandler(getProjects));
// route lấy item theo project id xử lý bất đồng bộ
projectRouter.get("/project/:id/item", asyncHandler(getItemByProjectId));
// route lấy project theo id xử lý bất đồng bộ
projectRouter.get("/project/:id", asyncHandler(getProjectById));
// route lấy thông tin của project xử lý bất đồng bộ
projectRouter.get("/project/:id/metadata", asyncHandler(getProjectMetadata))
// route cập nhật project xử lý bất đồng bộ
projectRouter.put("/project/:id", asyncHandler(updateProject));
// route xóa project xử lý bất đồng bộ
projectRouter.delete("/project/:id", asyncHandler(deleteProject));

export default projectRouter;
