// Giao diện cho item
export interface IItemResponse {
  _id: string;
  project: string;
  fileName: string;
  file: string;
  fileImage: string[];
  status: string;
  result: string[];
  modelResponseRaw: string;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
  pages: number;
}
// Giao diện cho response item
export interface IResponseItemData {
  items: IItemResponse[];
  totalPages: number;
}
// Giao diện cho item map
export interface IItemMap extends IItemResponse {
  id: string;
}
// Giao diện cho result
export interface IResult {
  _id: string;
  fieldType: string;
  name: string;
  value: string;
  rotateAngle: number;
  left_x: number;
  left_y: number;
  right_x: number;
  right_y: number;
  confidence_score: number;
  item: string;
}
// Giao diện cho metadata
export interface Metadata {
  totalDocuments: number;
  totalPages: number;
  totalPendingPages: number;
  totalSuccessfulPages: number;
  totalFailurePages: number;
}
// Giao diện cho upload response
export interface IUploadResponse {
  pdfUrl: string;
  imageUrls: string[];
  pages: number;
}
