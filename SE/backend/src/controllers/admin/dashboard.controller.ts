import { Response, Request, NextFunction } from "express";
import { User } from "../../models/user.model";
import { Project } from "../../models/project.model";
import dayjs from "dayjs";
import { Item } from "../../models/item.model";
//Lấy thống kê
export const getStatistic = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Đếm user (trừ admin)
    const totalUsers = await User.countDocuments({
      email: { $ne: "admin@gmail.com" },
    });//tổng số user (trừ admin)

    // Tổng storageUse của user (trừ admin)
    const storageResult = await User.aggregate([
      { $match: { email: { $ne: "admin@gmail.com" } } },
      { $group: { _id: null, total: { $sum: "$storageUse" } } },
    ]);//tổng storageUse của user (trừ admin)
    const totalStorage = storageResult[0]?.total || 0;

    // Đếm số project
    const totalProjects = await Project.countDocuments();//tổng số project

    return res.status(200).json({
      totalUsers,
      totalStorage,
      totalProjects,
    });
  } catch (err) {
    next(err);
  }
};
//Lấy dữ liệu cho biểu đồ dạng thống kê (biểu đồ cột)
export const getBarChartData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const days = parseInt((req.query.days as string) || "7", 10);//số ngày

    const today = dayjs().startOf("day");//ngày hiện tại

    // Tạo mảng kết quả
    const barData: { day: string; accounts: number; projects: number }[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = today.subtract(i, "day");//trừ i ngày từ ngày hiện tại
      const start = date.startOf("day").toDate();//ngày bắt đầu
      const end = date.endOf("day").toDate();//ngày kết thúc

      // Đếm account tạo trong ngày (trừ admin)
      const accounts = await User.countDocuments({
        email: { $ne: "admin@gmail.com" },
        createdAt: { $gte: start, $lte: end },
      });//tổng số account tạo trong ngày (trừ admin)

      // Đếm project tạo trong ngày
      const projects = await Project.countDocuments({
        createdAt: { $gte: start, $lte: end },
      });//tổng số project tạo trong ngày

      barData.push({
        day: date.format("DD MMM"), 
        accounts,
        projects,
      });
    }

    return res.status(200).json(barData);
  } catch (err) {
    next(err);
  }
};
//Lấy dữ liệu cho biểu đồ dạng thống kê (biểu đồ tròn)
export const getDonutChartData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const range = (req.query.range as string) || "monthly";//khoảng thời gian
    // range = "weekly" | "monthly" | "all"

    let match: Record<string, any> = {};
    const today = dayjs().endOf("day");

    if (range === "weekly") {
      const startDate = today.subtract(7, "day").startOf("day").toDate();
      match = { createdAt: { $gte: startDate, $lte: today.toDate() } };
    } else if (range === "monthly") {
      const startDate = today.subtract(1, "month").startOf("day").toDate();
      match = { createdAt: { $gte: startDate, $lte: today.toDate() } };
    } 
    // nếu là "all" thì match rỗng => lấy hết

    // aggregate theo status
    const result = await Item.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$status",
          value: { $sum: 1 },
        },
      },
    ]);

    // Tạo map mặc định
    const defaultStatus = {
      success: 0,
      pending: 0,
      fail: 0,
    };

    // Ghi đè bằng dữ liệu từ aggregate
    result.forEach((item) => {
      if (defaultStatus.hasOwnProperty(item._id)) {
        defaultStatus[item._id as keyof typeof defaultStatus] = item.value;
      }
    });

    // Chuyển về array cho chart
    const donutData = Object.entries(defaultStatus).map(([name, value]) => ({
      name,
      value,
    }));

    return res.status(200).json(donutData);
  } catch (err) {
    next(err);
  }
};



