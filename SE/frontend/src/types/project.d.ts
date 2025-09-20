// Định nghĩa interface cho project
export interface IProject {
  _id: string;//ID của project
  name: string;//Tên project
  description: string;//Mô tả project
  size: number;//Kích thước project
  totalItems: number;//Tổng số item
  createdAt: Date;//Thời gian tạo
  updatedAt: Date;//Thời gian cập nhật
}
