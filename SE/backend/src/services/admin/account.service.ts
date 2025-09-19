import { Project } from "../../models/project.model";
import { User } from "../../models/user.model";
/**
 * Dịch vụ quản lý tài khoản người dùng
 */
export const AdminAccountService = {
  /**
   * Lấy danh sách thông tin người dùng
   * @param page - Trang hiện tại
   * @param take - Số lượng thông tin người dùng mỗi trang
   * @returns Danh sách thông tin người dùng và tổng số người dùng
   */
  getAllListUserInfo: async (
    page: number,//Trang hiện tại
    take: number//Số lượng thông tin người dùng mỗi trang
  ): Promise<{
    users: any[]; 
    totalUsers: number;
  }> => {
    const skip = (page - 1) * take;//Bỏ qua số lượng thông tin người dùng đã hiển thị trên các trang trước

    const [users, totalUsers] = await Promise.all([
      User.find({ email: { $ne: "admin@gmail.com" } })//Lấy danh sách thông tin người dùng không phải admin
        .select("-password -role")//Loại bỏ mật khẩu và vai trò khỏi kết quả trả về
        .lean()//Trả về kết quả dưới dạng mảng thay vì cursor
        .skip(skip)//Bỏ qua số lượng thông tin người dùng đã hiển thị trên các trang trước
        .limit(take),//Giới hạn số lượng thông tin người dùng mỗi trang
      User.countDocuments({ email: { $ne: "admin@gmail.com" } }),//Tính tổng số lượng thông tin người dùng không phải admin
    ]);
    /**
     * Thêm số lượng dự án và tổng số lượng item cho mỗi người dùng
     */
    const usersWithProject = await Promise.all(
      users.map(async (user) => {
        const projects = await Project.find({ user: user._id }).lean();//Lấy danh sách các dự án của người dùng

        const totalProjects = projects.length;//Tính tổng số lượng dự án của người dùng
        const totalItems = projects.reduce(
          (sum, project) => sum + (project.totalItems ?? 0),
          0
        );//Tính tổng số lượng item của người dùng

        return {
          ...user,//Trả về thông tin người dùng
          totalProjects,//Trả về số lượng dự án của người dùng
          totalItems,//Trả về tổng số lượng item của người dùng
        };
      })
    );

    return {
      users: usersWithProject,//Trả về danh sách thông tin người dùng với số lượng dự án và tổng số lượng item
      totalUsers,
    };
  },
/**
 * Lấy danh sách các dự án của người dùng
 */
  getProjectById: async (id: string) => {
    console.log(id);//In ra id người dùng
    const projects = await Project.find({ user: id, isDelete: false }).sort({//Lấy danh sách các dự án của người dùng
      updatedAt: -1,
    });
    return projects;//Trả về danh sách các dự án của người dùng
  },//Kết thúc phương thức xử lý logic nghiệp vụ getProjectById
};
