import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../helpers/auth.helper";
import { getUser, updateUser } from "../../controllers/user.controller";
// Xử lý các route liên quan đến user
const userRouter = Router();
userRouter.use(authenticate);//Áp dụng middleware authentication cho tất cả các route của user
userRouter.get("/me", asyncHandler(getUser));//Route lấy thông tin user (profile)
userRouter.put("/me/:id", asyncHandler(updateUser));//Route cập nhật thông tin user thông qua id (profile)

export default userRouter;
