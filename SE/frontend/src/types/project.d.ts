// Giao diện cho project
export interface IProject {
  _id: string;
  name: string;
  description: string;
  size: number;
  totalItems: number;
  createdAt: Date;
  updatedAt: Date;
}
