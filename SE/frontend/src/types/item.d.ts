// Định nghĩa interface cho item response
export interface IItemResponse {
  _id: string;//ID của item
  project: string;//ID của project
  fileName: string;//Tên file
  file: string;//URL của file
  fileImage: string[];//URL của file image
  status: string;//Trạng thái
  result: string[];//Kết quả
  size: number;//Kích thước
  modelResponseRaw: string;//Phản hồi của model
  isEdited: boolean;//Đã được chỉnh sửa chưa
  createdAt: Date;//Thời gian tạo
  updatedAt: Date;//Thời gian cập nhật
  pages: number;//Tổng số page
}

// Định nghĩa interface cho response item data
export interface IResponseItemData {
  items: IItemResponse[];//Danh sách item
  totalPages: number;//Tổng số page
}

// Định nghĩa interface cho response item storage
export interface IReponseItemStorage {
  count: number;//Tổng số item
  data: IItemResponse[];//Danh sách item
  success: boolean;//Thành công hay không
}

// Định nghĩa interface cho item map
export interface IItemMap extends IItemResponse {
  id: string;//ID của item
}

// Định nghĩa interface cho result
export interface IResult {
  _id: string;//ID của result
  fieldType: string;//Loại field
  name: string;//Tên field
  value: string;//Giá trị field
  rotateAngle: number;//Góc quay
  left_x: number;//Tọa độ trái trên
  left_y: number;//Tọa độ trái trên
  right_x: number;//Tọa độ phải dưới
  right_y: number;//Tọa độ phải dưới
  confidence_score: number;//Điểm tin cậy
  item: string;//ID của item
}

// Định nghĩa interface cho metadata
export interface Metadata {
  totalDocuments: number;//Tổng số document
  totalPages: number;//Tổng số page
  totalPendingPages: number;//Tổng số page pending
  totalSuccessfulPages: number;//Tổng số page thành công
  totalFailurePages: number;//Tổng số page thất bại
}

// Định nghĩa interface cho upload response
export interface IUploadResponse {
  pdfUrl: string;//URL của file pdf
  imageUrls: string[];//URL của file image
  pages: number;//Tổng số page
}
