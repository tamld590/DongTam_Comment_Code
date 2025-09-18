export interface IUser {
  name: string;
  email: string;
}

export interface IUserInfo extends IUser {
  storage: number;
  projects: number;
  items: number;
}

export interface IUserUpdateRequest {
  userId?: string;
  avatar?: string;
  name: string;
  password: string;
}

export interface IUserTopInfo extends IUserInfo {
  id: number | string;
}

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

export interface IAccountResponse {
  users: IUserResponse[];
  totalPages: number;
}
