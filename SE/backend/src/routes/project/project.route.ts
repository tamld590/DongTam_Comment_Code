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

const projectRouter = Router();

projectRouter.use(authenticate);

projectRouter.post("/project", asyncHandler(createProject));
projectRouter.get("/project", asyncHandler(getProjects));
projectRouter.get("/project/:id/item", asyncHandler(getItemByProjectId));
projectRouter.get("/project/:id", asyncHandler(getProjectById));
projectRouter.get("/project/:id/metadata", asyncHandler(getProjectMetadata))
projectRouter.put("/project/:id", asyncHandler(updateProject));
projectRouter.delete("/project/:id", asyncHandler(deleteProject));

export default projectRouter;
