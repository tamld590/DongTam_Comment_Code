// Định nghĩa interface cho user
export interface IUser {
  name: string;//Tên user
  email: string;//Email user
}
// Định nghĩa interface cho user info
export interface IUserInfo extends IUser {
  storage: number;//Kích thước storage
  projects: number;//Tổng số project
  items: number;//Tổng số item
}
// Định nghĩa interface cho user update request
export interface IUserUpdateRequest {
  userId?: string;//ID của user
  avatar?: string;//URL của avatar
  name: string;//Tên user
  password: string;//Mật khẩu user
}

// Định nghĩa interface cho user top info
export interface IUserTopInfo extends IUserInfo {
  id: number | string;//ID của user
}

// Định nghĩa interface cho user response
export interface IUserResponse {
  _id: string;//ID của user
  id: string;//ID của user
  name: string;//Tên user
  email: string;//Email user
  avatar: string;//URL của avatar
  storageUse: number;//Kích thước storage đã sử dụng
  createdAt: Date;//Thời gian tạo
  updatedAt: Date;//Thời gian cập nhật
  totalProjects: number;//Tổng số project
  totalItems: number;//Tổng số item
}

// Định nghĩa interface cho account response
export interface IAccountResponse {
  users: IUserResponse[];//Danh sách user
  totalPages: number;//Tổng số trang
}
