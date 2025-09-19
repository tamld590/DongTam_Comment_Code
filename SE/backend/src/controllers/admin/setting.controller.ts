import { NextFunction, Request, Response } from "express";
import { Setting } from "../../models/setting.model";

export const getSetting = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const setting = await Setting.findOne();
  return res.json(setting);
};

export const updateSetting = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { updateStorage } = req.body;
    const setting = await Setting.findOneAndUpdate(
        {},
        { maxStorage: updateStorage },
        { new: true }
    );
    return res.json(setting);
};
