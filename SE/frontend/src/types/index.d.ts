// Định nghĩa interface cho header của table
export interface ITableHeader<T extends { id: string | number }> {
  label: string;//Tiêu đề của header
  renderRow?: (data: T, rowIndex: number) => React.ReactNode;//Render row(định nghĩa cách hiển thị mỗi row)
  renderHeader?: (data: string) => React.ReactNode;//Render header(định nghĩa cách hiển thị header)
}
