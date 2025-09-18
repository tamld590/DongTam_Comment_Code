import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../helpers/auth.helper";
import { getUser, updateUser } from "../../controllers/user.controller";

const userRouter = Router();// router user
// middleware xác thực người dùng
userRouter.use(authenticate);
// route lấy thông tin người dùng xử lý bất đồng bộ
userRouter.get("/me", asyncHandler(getUser));
// route cập nhật thông tin người dùng xử lý bất đồng bộ
userRouter.put("/me/:id", asyncHandler(updateUser));

export default userRouter;
