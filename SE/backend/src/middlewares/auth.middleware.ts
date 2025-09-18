import { Request, Response, NextFunction, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";
// middleware xác thực người dùng
export const authenticate: RequestHandler = async (
  req: Request,// request
  res: Response,// response
  next: NextFunction// next function
) => {
  const authHeader = req.headers.authorization;// lấy thông tin xác thực từ phía client gửi lên
  if (!authHeader) {
    res.status(401).json({ message: "AUTH_ERROR" });// Nếu không có header Authorization
    return;
  }
  // Tách lấy token từ header
  const token = authHeader.split(" ")[1];
  try {
    const decoded = await jwt.verify(token, JWT_SECRET);// Xác thực token
    (req as any).user = decoded;// Lưu thông tin user vào request
    next();
  } catch {
    res.status(403).json({ message: "AUTH_ERROR" });// Nếu xác thực thất bại
    return;
  }
};

// middleware xác thực quản trị viên
export const adminAuthenticate: RequestHandler = async (
  req: Request,// request
  res: Response,// response
  next: NextFunction// next function
) => {
  const user = (req as any).user;// lấy thông tin user từ phía client gửi lên

  if (!user) {
    console.log("Log 1");// in ra thông tin user lên console
    res.status(401).json({ message: "AUTH_ERROR" });// Nếu không có thông tin user để xác thực
    return;
  }

  const userAdmin = await User.findById(user.id).lean();// tìm kiếm user trong database
  if (
    userAdmin &&
    userAdmin.role === "000" &&
    userAdmin.email === "admin@gmail.com"
  ) {
    next(); // pass qua (cho phép truy cập)
    console.log("Admin account: ", userAdmin);// in ra thông tin user admin
  } else {
    res.status(403).json({ message: "FORBIDDEN" });// Chặn nếu không có quyền truy cập của admin
    return;
  }
};
