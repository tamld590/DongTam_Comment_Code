// eslint-disable-next-line @typescript-eslint/no-explicit-any
// Định nghĩa interface cho result response
export interface IResultResponse {
  fieldType: "TEXT" | "TABLE";//Loại field
  name: string;//Tên field
  editedName: string;//Tên field đã chỉnh sửa
  id: number;//ID của field
  value: string | Record<string, any>[];//Giá trị field
  editedValue: string | Record<string, any>[];//Giá trị field đã chỉnh sửa
  isEdit: boolean;//Đã được chỉnh sửa chưa
  page: number;//Trang của field
  item: string;//ID của item
  status: "SUCCESS" | "FAILURE";//Trạng thái
  _id: string;//ID của result
}
