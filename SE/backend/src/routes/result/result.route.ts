import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../helpers/auth.helper";
import { updateResult } from "../../controllers/result.controller";

const resultRouter = Router();// router result
// middleware xác thực người dùng
resultRouter.use(authenticate);
// route cập nhật result xử lý bất đồng bộ
resultRouter.put("/result/:id", asyncHandler(updateResult));

export default resultRouter;
