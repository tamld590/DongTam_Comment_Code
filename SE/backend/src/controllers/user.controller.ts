import { Request, Response } from "express";
import { UserService } from "../services/user.service";
// Lấy thông tin user cho profile
export const getUser = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;// lấy id người dùng
  const user = await UserService.getMe(userId);// tìm kiếm user thông qua id người dùng
  if (!user) return res.status(404).json({ message: "Not found" });// trả về lỗi
  res.json(user);// trả về thông tin user
};

// Cập nhật thông tin user trong trang profile
export const updateUser = async (req: Request, res: Response) => {
  const id = (req as any).params.id;// khởi tạo giá trị id
  const userId = (req as any).user.id;// lấy id người dùng
  if (id !== userId) {
    return res.status(403).json({ message: "Forbidden!" });// trả về lỗi
  }
  const updated = await UserService.updateMe(id, req.body);// cập nhật thông tin user thông qua id người dùng
  res.json(updated);// trả về thông tin user đã được cập nhật
};
