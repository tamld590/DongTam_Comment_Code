import express from "express";
import { login, register } from "../../controllers/auth.controller";
import { asyncHandler } from "../../helpers/auth.helper";

const authRouter = express.Router();
// route đăng ký xử lý bất đồng bộ
authRouter.post("/register", asyncHandler(register));
// route đăng nhập xử lý bất đồng bộ
authRouter.post("/login", asyncHandler(login));

export default authRouter;
