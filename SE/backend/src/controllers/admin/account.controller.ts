import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.model";
import { AdminAccountService } from "../../services/admin/account.service";

export const getAllAccounts = async (
  req: Request,// request
  res: Response,// response
  next: NextFunction// next function
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;// trang hiện tại
    const take = parseInt(req.query.take as string) || 10;// tổng số user trong 1 trang

    const { users, totalUsers } = await AdminAccountService.getAllListUserInfo(page, take);// lấy danh sách user
    const totalPages = Math.ceil(totalUsers / take);// tổng số trang
    if (!users) {
      return res
        .status(204)
        .json({ message: "There is have no users in your system" });
    }
    return res.json({ users, totalPages });
  } catch (err) {
    res.status(500).json({ message: "Server Internal Error" });
  }
};
