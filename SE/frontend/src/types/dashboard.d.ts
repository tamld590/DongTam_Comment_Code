// Định nghĩa interface cho thống kê tổng quan
export interface IStatistic {
  totalUsers: number;      // Tổng số người dùng
  totalStorage: number;    // Tổng dung lượng lưu trữ (tính bằng KB hoặc bytes)
  totalProjects: number;   // Tổng số dự án
}

// Định nghĩa interface cho dữ liệu thống kê tài khoản và dự án theo ngày
export interface IAccountAndProject {
  day: string;            // Ngày thống kê (định dạng chuỗi)
  acccounts: number;      // Số tài khoản mới trong ngày
  projects: number;       // Số dự án mới trong ngày
}

// Định nghĩa interface cho trạng thái dự án
export interface IProjectStatus {
  name: string;          // Tên trạng thái (ví dụ: "Hoàn thành", "Đang xử lý")
  value: number;         // Số lượng dự án có trạng thái tương ứng
}

// Định nghĩa interface cho top người dùng sử dụng nhiều lưu trữ
export interface ITopUserStorage {
  _id: string;           // ID của người dùng
  name: string;          // Tên người dùng
  email: string;         // Email người dùng
  storageUse: number;    // Dung lượng lưu trữ đã sử dụng (tính bằng KB hoặc bytes)
}