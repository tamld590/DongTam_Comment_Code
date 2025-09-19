import { Request, Response } from "express";
import { UserService } from "../services/user.service";
//Lấy thông tin user thông qua request
export const getUser = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;//Lấy id từ token
  const user = await UserService.getMe(userId);//Lấy thông tin user từ service
  if (!user) return res.status(404).json({ message: "Not found" });
  res.json(user);
};

//Cập nhật thông tin user thông qua request
export const updateUser = async (req: Request, res: Response) => {
  const id = (req as any).params.id;//Lấy id từ params
  const userId = (req as any).user.id;//Lấy id từ token
  if (id !== userId) {
    return res.status(403).json({ message: "Forbidden!" });
  }
  const updated = await UserService.updateMe(id, req.body);//Cập nhật thông tin user từ service
  res.json(updated);
};
