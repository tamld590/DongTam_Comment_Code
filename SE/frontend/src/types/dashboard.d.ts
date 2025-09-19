export interface IStatistic {
  totalUsers: number;
  totalStorage: number;
  totalProjects: number;
}

export interface IAccountAndProject {
  day: string;
  acccounts: number;
  projects: number;
}

export interface IProjectStatus {
  name: string;
  value: number;
}

export interface ITopUserStorage {
  _id: string;
  name: string;
  email: string;
  storageUse: number;
}
