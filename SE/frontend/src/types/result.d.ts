// Giao diện cho result response
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IResultResponse {
  fieldType: "TEXT" | "TABLE";
  name: string;
  editedName: string;
  id: number;
  value: string | Record<string, any>[];
  editedValue: string | Record<string, any>[];
  isEdit: boolean;
  page: number;
  item: string;
  status: "SUCCESS" | "FAILURE";
  _id: string;
}
