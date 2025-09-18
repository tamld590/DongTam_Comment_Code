// Giao diện cho header của table
export interface ITableHeader<T extends { id: string | number }> {
  label: string;
  renderRow?: (data: T, rowIndex: number) => React.ReactNode;//Hiển thị hàng
  renderHeader?: (data: string) => React.ReactNode;//Hiển thị header
}
