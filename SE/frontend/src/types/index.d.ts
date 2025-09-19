export interface ITableHeader<T extends { id: string | number }> {
  label: string;
  renderRow?: (data: T, rowIndex: number) => React.ReactNode;
  renderHeader?: (data: string) => React.ReactNode;
}
