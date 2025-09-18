import { NextFunction, Request, Response } from "express";
import { Setting } from "../../models/setting.model";
// cài đặt max storage
export const getSetting = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const setting = await Setting.find();// tìm kiếm max storage
  return res.json(setting);
};
// cập nhật max storage
export const updateSetting = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { updateStorage } = req.body;// lấy max storage
    const setting = await Setting.findOneAndUpdate(
        {},
        { maxStorage: updateStorage },
        { new: true }
    );// tìm 1 cái rồi cập nhật max storage
    return res.json(setting);
};
