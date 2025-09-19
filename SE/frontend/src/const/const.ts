import React from "react";

export interface IOption {
  label: React.ReactNode;
  value: string;
}


export interface IProjectItem {
  id: number;
  name: string;
  pageNumber: number;
  status: string;
  uploadAt: Date;
  updatedAt: Date;
}
