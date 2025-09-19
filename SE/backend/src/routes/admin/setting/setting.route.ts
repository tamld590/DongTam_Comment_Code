import { Router } from "express";

import { asyncHandler } from "../../../helpers/auth.helper";
import {
  getSetting,
  updateSetting,
} from "../../../controllers/admin/setting.controller";
// Xử lý các route liên quan đến setting của admin
const settingRouter = Router();

settingRouter.get("/settings", asyncHandler(getSetting));//Route lấy thông tin setting
settingRouter.patch("/settings", asyncHandler(updateSetting));//Route cập nhật thông tin setting

export default settingRouter;
