// controllers/auth.controller.ts
import { Request, Response } from "express";
import { loginService, registerService } from "../services/auth.service";
//Logic phản hồi yêu cầu đăng ký
export const register = async (req: Request, res: Response) => {
  console.log(req.body);
  const { name, email, password } = req.body;//lấy thông tin từ request
  try {
    const result = await registerService({ name, email, password });//gọi service đăng ký
    res.status(201).json(result);//trả về kết quả
  } catch (err: any) {
    const code = err.message === "EMAIL_EXISTS" ? 400 : 500;//trả về lỗi do email đã tồn tại hoặc server internal error
    res.status(code).json({ message: err.message });//trả về lỗi
  }
};

//Logic phản hồi yêu cầu đăng nhập
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;//lấy thông tin từ request
  try {
    const result = await loginService({ email, password });//gọi service đăng nhập
    res.status(200).json(result);//trả về kết quả
  } catch (err: any) {
    let code = 500;//trả về lỗi server internal error
    let message = "Something went wrong";//trả về lỗi

    if (
      err.message === "EMAIL_NOT_FOUND" ||
      err.message === "INVALID_PASSWORD"
    ) {
      code = 400;//trả về lỗi do email không tồn tại hoặc mật khẩu không chính xác
      message = err.message;//trả về lỗi
    }

    res.status(code).json({ message });//trả về lỗi
  }
};
