import React from "react";
//Khai báo interface option
export interface IOption {
  label: React.ReactNode;
  value: string;
}

//Khai báo interface project item
export interface IProjectItem {
  id: number;
  name: string;
  pageNumber: number;
  status: string;
  uploadAt: Date;
  updatedAt: Date;
}
