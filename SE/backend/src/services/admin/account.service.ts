import { Project } from "../../models/project.model";
import { User } from "../../models/user.model";
// định nghĩa logic nghiệp vụ cho admin
export const AdminAccountService = {
  getAllListUserInfo: async (
    page: number,
    take: number
  ): Promise<{
    users: any[]; // hoặc IUserResponse[]
    totalUsers: number;
  }> => {
    const skip = (page - 1) * take;// số lượng user bỏ qua

    // Lấy danh sách user (trừ admin) với phân trang
    const [users, totalUsers] = await Promise.all([
      User.find({ email: { $ne: "admin@gmail.com" } })
        .select("-password -role")
        .lean()
        .skip(skip)
        .limit(take),
      User.countDocuments({ email: { $ne: "admin@gmail.com" } }),// số lượng user
    ]);

    // Gắn thêm thông tin project cho từng user
    const usersWithProject = await Promise.all(
      users.map(async (user) => {
        const projects = await Project.find({ user: user._id }).lean(); // số lượng project tìm kiếm bằng user id

        const totalProjects = projects.length;
        const totalItems = projects.reduce(
          (sum, project) => sum + (project.totalItems ?? 0),
          0
        );

        return {
          ...user,
          totalProjects,
          totalItems,
        };
      })
    );

    return {
      users: usersWithProject,
      totalUsers,
    };
  },
};
