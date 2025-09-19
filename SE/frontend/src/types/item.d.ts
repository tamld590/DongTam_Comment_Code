export interface IItemResponse {
  _id: string;
  project: string;
  fileName: string;
  file: string;
  fileImage: string[];
  status: string;
  result: string[];
  size: number;
  modelResponseRaw: string;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
  pages: number;
}

export interface IResponseItemData {
  items: IItemResponse[];
  totalPages: number;
}

export interface IReponseItemStorage {
  count: number;
  data: IItemResponse[];
  success: boolean;
}

export interface IItemMap extends IItemResponse {
  id: string;
}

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

export interface Metadata {
  totalDocuments: number;
  totalPages: number;
  totalPendingPages: number;
  totalSuccessfulPages: number;
  totalFailurePages: number;
}

export interface IUploadResponse {
  pdfUrl: string;
  imageUrls: string[];
  pages: number;
}
