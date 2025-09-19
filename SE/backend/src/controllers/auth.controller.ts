// controllers/auth.controller.ts
import { Request, Response } from "express";
import { loginService, registerService } from "../services/auth.service";
// Xử lý yêu cầu đăng ký tài khoản người dùng mới
export const register = async (req: Request, res: Response) => {
  console.log(req.body);//in ra body
  const { name, email, password } = req.body;//lấy thông tin
  try {
    const result = await registerService({ name, email, password });//gọi service đăng ký
    res.status(201).json(result);//trả về kết quả
  } catch (err: any) {
    const code = err.message === "EMAIL_EXISTS" ? 400 : 500;//kiểm tra lỗi
    res.status(code).json({ message: err.message });//trả về kết quả
  }
};
// Xử lý yêu cầu đăng nhập tài khoản người dùng
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;//lấy thông tin
  try {
    const result = await loginService({ email, password });//gọi service đăng nhập
    res.status(200).json(result);//trả về kết quả
  } catch (err: any) {
    let code = 500;//lỗi
    let message = "Something went wrong";//lỗi

    if (
      err.message === "EMAIL_NOT_FOUND" ||
      err.message === "INVALID_PASSWORD"
    ) {
      code = 400;//lỗi
      message = err.message;//lỗi
    }

    res.status(code).json({ message });//trả về kết quả
  }
};
