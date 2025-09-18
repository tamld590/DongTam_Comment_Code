import { Router } from "express";

import { asyncHandler } from "../../../helpers/auth.helper";
import {
  getSetting,
  updateSetting,
} from "../../../controllers/admin/setting.controller";

const settingRouter = Router();
// route lấy danh sách setting xử lý bất đồng bộ
settingRouter.get("/settings", asyncHandler(getSetting));
// route cập nhật setting xử lý bất đồng bộ
settingRouter.patch("/settings", asyncHandler(updateSetting));

export default settingRouter;
