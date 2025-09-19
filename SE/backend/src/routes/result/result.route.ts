import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../helpers/auth.helper";
import { updateResult } from "../../controllers/result.controller";
// Xử lý các route liên quan đến result
const resultRouter = Router(); 
resultRouter.use(authenticate);//Áp dụng middleware authentication cho tất cả các route của result
resultRouter.put("/result/:id", asyncHandler(updateResult));//Route cập nhật thông tin result thông qua id

export default resultRouter;
