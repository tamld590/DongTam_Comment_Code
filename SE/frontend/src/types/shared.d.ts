export interface ITrashItem {
  _id: string;
  name: string;
  deleteDate: string;
  type: string;
}

export interface IPagination {
  page: number;
  take: number;
  totalItems: number;
  totalPages: number;
}

export interface IGetTrashItem {
  entities: ITrashItem[];
  pagination: IPagination;
}
