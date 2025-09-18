// Giao diện cho user
export interface IUser {
  name: string;
  email: string;
}
// Giao diện cho user info
export interface IUserInfo extends IUser {
  storage: number;
  projects: number;
  items: number;
}
// Giao diện cho user update request
export interface IUserUpdateRequest {
  userId?: string;
  avatar?: string;
  name: string;
  password: string;
}
// Giao diện cho user top info
export interface IUserTopInfo extends IUserInfo {
  id: number | string;
}
// Giao diện cho user response
export interface IUserResponse {
  _id: string;
  id: string;
  name: string;
  email: string;
  avatar: string;
  storageUse: number;
  createdAt: Date;
  updatedAt: Date;
  totalProjects: number;
  totalItems: number;
}
// Giao diện cho account response
export interface IAccountResponse {
  users: IUserResponse[];
  totalPages: number;
}
