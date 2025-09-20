// Định nghĩa interface cho trash item
export interface ITrashItem {
  _id: string;//ID của trash item
  name: string;//Tên trash item
  deleteDate: string;//Ngày xóa
  type: string;//Loại trash item
}

// Định nghĩa interface cho pagination
export interface IPagination {
  page: number;//Trang hiện tại
  take: number;//Số item mỗi trang
  totalItems: number;//Tổng số item
  totalPages: number;//Tổng số trang
}

// Định nghĩa interface cho get trash item
export interface IGetTrashItem {
  entities: ITrashItem[];//Danh sách trash item
  pagination: IPagination;//Phân trang
}
