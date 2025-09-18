// controllers/auth.controller.ts
import { Request, Response } from "express";
import { loginService, registerService } from "../services/auth.service";
// Xử lý yêu cầu đăng ký tài khoản người dùng mới
export const register = async (req: Request, res: Response) => {
  console.log(req.body);
  const { name, email, password } = req.body;
  try {
    const result = await registerService({ name, email, password });
    res.status(201).json(result);
  } catch (err: any) {
    const code = err.message === "EMAIL_EXISTS" ? 400 : 500;
    res.status(code).json({ message: err.message });
  }
};
// Xử lý yêu cầu đăng nhập tài khoản người dùng
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const result = await loginService({ email, password });
    res.status(200).json(result);
  } catch (err: any) {
    let code = 500;
    let message = "Something went wrong";

    if (
      err.message === "EMAIL_NOT_FOUND" ||
      err.message === "INVALID_PASSWORD"
    ) {
      code = 400;
      message = err.message;
    }

    res.status(code).json({ message });
  }
};
