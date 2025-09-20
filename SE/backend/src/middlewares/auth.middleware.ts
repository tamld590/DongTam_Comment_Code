import { Request, Response, NextFunction, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";
//Hàm xử lý request/response để kiểm tra người dùng có quyền truy cập không
const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";
//middleware để xác thực token
export const authenticate: RequestHandler = async (
  req: Request,//yêu cầu từ client
  res: Response,//phản hồi từ server
  next: NextFunction//cho phép chuyển tiếp đến middleware tiếp theo
) => {
  const authHeader = req.headers.authorization;//lấy token từ header để xác thực
  if (!authHeader) {
    res.status(401).json({ message: "AUTH_ERROR" });//Trả về lỗi (không có quyền truy cập) nếu không có token
    return;
  }

  const token = authHeader.split(" ")[1];//lấy token từ header để xác thực
  try {
    const decoded = await jwt.verify(token, JWT_SECRET);//Xác thực token
    (req as any).user = decoded;//Lưu thông tin user vào request
    next();
  } catch {
    res.status(403).json({ message: "AUTH_ERROR" });//Trả về lỗi nếu token không hợp lệ hoặc hết hạn
    return;
  }
};

//middleware để xác thực admin
export const adminAuthenticate: RequestHandler = async (
  req: Request,//yêu cầu từ client
  res: Response,//phản hồi từ server
  next: NextFunction//cho phép chuyển tiếp đến middleware tiếp theo
) => {
  const user = (req as any).user;//Lấy thông tin user từ request

  if (!user) {
    console.log("Log 1"); //In thông tin user
    res.status(401).json({ message: "AUTH_ERROR" });//Trả về lỗi (không có quyền truy cập) nếu không có token
    return;
  }

  const userAdmin = await User.findById(user.id).lean();//Lấy thông tin user từ database
  if (
    userAdmin &&
    userAdmin.role === "000" &&
    userAdmin.email === "admin@gmail.com"
  ) {
    next(); // pass qua middleware tiếp theo
    console.log("Admin account: ", userAdmin);//In thông tin admin
  } else {
    res.status(403).json({ message: "FORBIDDEN" });//Trả về lỗi (không có quyền truy cập) nếu không phải admin
    return;
  }
};
