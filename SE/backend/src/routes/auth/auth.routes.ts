import express from "express";
import { login, register } from "../../controllers/auth.controller";
import { asyncHandler } from "../../helpers/auth.helper";
// Xử lý các route liên quan đến authentication
const authRouter = express.Router();

authRouter.post("/register", asyncHandler(register));//Route đăng ký
authRouter.post("/login", asyncHandler(login));//Route đăng nhập

export default authRouter;
