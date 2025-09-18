import { Request, Response, NextFunction, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";
// middleware xác thực người dùng
export const authenticate: RequestHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    res.status(401).json({ message: "AUTH_ERROR" });
    return;
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = await jwt.verify(token, JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch {
    res.status(403).json({ message: "AUTH_ERROR" });
    return;
  }
};

// middleware xác thực quản trị viên
export const adminAuthenticate: RequestHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const user = (req as any).user;

  if (!user) {
    console.log("Log 1");// in ra thông tin user
    res.status(401).json({ message: "AUTH_ERROR" });
  }

  const userAdmin = await User.findById(user.id).lean();// tìm kiếm user trong database
  if (
    userAdmin &&
    userAdmin.role === "000" &&
    userAdmin.email === "admin@gmail.com"
  ) {
    next(); // pass qua
    console.log("Admin account: ", userAdmin);// in ra thông tin user admin
  } else {
    res.status(403).json({ message: "FORBIDDEN" });
    return;
  }
};
