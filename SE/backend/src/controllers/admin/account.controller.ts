import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.model";
import { AdminAccountService } from "../../services/admin/account.service";
//Get all accounts
export const getAllAccounts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;//trang hiện tại
    const take = parseInt(req.query.take as string) || 10;//số lượng người dùng mỗi trang

    const { users, totalUsers } = await AdminAccountService.getAllListUserInfo(
      page,
      take
    );//lấy danh sách tất cả người dùng
    const totalPages = Math.ceil(totalUsers / take);//tính tổng số trang
    if (!users) {
      return res
        .status(204)
        .json({ message: "There is have no users in your system" });//Trả về lỗi do không có người dùng
    }
    return res.json({ users, totalPages });
  } catch (err) {
    res.status(500).json({ message: "Server Internal Error" });//Trả về lỗi do server internal error
  }
};
//Lấy thông tin project theo id
export const getProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;//id của project
    if (!id) {
      return res.status(204).json({ message: "No id in request" });
    }
    const projects = await AdminAccountService.getProjectById(id);//lấy thông tin project theo id
    if (!projects) {
      return res.status(404).json({ message: "Not found" });//Trả về lỗi do không tìm thấy project
    }
    return res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server Internal Error" });//Trả về lỗi do server internal error
  }
};
//Lấy top users by storage
export const getTopUsersByStorage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5;// default limit is 5
    const topUsers = await User.find({ email: { $ne: "admin@gmail.com" } })// tìm người dùng không phải admin
      .sort({ storageUse: -1 })// sắp xếp theo dung lượng storageUse giảm dần
      .limit(limit)// giới hạn số lượng người dùng trả về
      .select("name email _id storageUse");// chọn các trường cần trả về

    if (!topUsers || topUsers.length === 0) {
      return res.status(204).json({ message: "No users found" });//Trả về lỗi do không tìm thấy user
    }

    return res.json(topUsers);//Trả về danh sách top users
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Internal Error" });//Trả về lỗi do server internal error
  }
};
