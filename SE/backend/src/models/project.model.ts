// models/project.model.ts
import { Schema, model, Types, Document } from "mongoose";
//định nghĩa interface cho project
export interface IProject extends Document {
  name: string;
  description?: string;
  user: Types.ObjectId;
  size: number;
  isDelete: boolean;
  deleteDate: Date;
  totalItems: number;
}

//khởi tạo schema
const ProjectSchema = new Schema<IProject>(
  {
    name: { type: String, required: true },
    description: { type: String },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    size: { type: Schema.Types.Number, required: true, default: 0 },
    isDelete: { type: Schema.Types.Boolean, default: false },
    deleteDate: { type: Schema.Types.Date },
    totalItems: { type: Schema.Types.Number, required: true, default: 0 },
  },
  { timestamps: true }
);

//export collection cho Project ra database
export const Project = model<IProject>("Project", ProjectSchema);
