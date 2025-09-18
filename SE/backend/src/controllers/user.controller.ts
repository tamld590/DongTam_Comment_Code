import { Request, Response } from "express";
import { UserService } from "../services/user.service";

export const getUser = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const user = await UserService.getMe(userId);
  if (!user) return res.status(404).json({ message: "Not found" });
  res.json(user);
};

export const updateUser = async (req: Request, res: Response) => {
  const id = (req as any).params.id;
  const userId = (req as any).user.id;
  if (id !== userId) {
    return res.status(403).json({ message: "Forbidden!" });
  }
  const updated = await UserService.updateMe(id, req.body);
  res.json(updated);
};
