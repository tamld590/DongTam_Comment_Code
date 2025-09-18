import { Schema, model, Document } from "mongoose";
// định nghĩa interface cho result
export interface IResult extends Document {
  fieldType: string;
  name: string;
  id: number;
  value: any;
  page: number;
  item: Schema.Types.Mixed;
  isEdit: boolean;
  editedName: string;
  editedValue: any;
  status: string;
}
// định nghĩa schema cho collection result
const ResultFieldSchema = new Schema<IResult>(
  {
    fieldType: {
      type: String,
      enum: ["TEXT", "TABLE"],
      required: true,
    },
    name: { type: String, required: true },
    id: { type: Number, required: true, index: false, unique: false },
    value: { type: Schema.Types.Mixed, required: true },
    item: { type: Schema.Types.ObjectId, ref: "Item", required: true },
    isEdit: { type: Schema.Types.Boolean, default: false },
    editedName: { type: String },
    editedValue: { type: Schema.Types.Mixed },
    page: Number,
    status: { type: String, enum: ["SUCCESS", "FAILURE"], required: true },
  },
  { timestamps: true }
);
// export collection Result ra để sử dụng
export const Result = model<IResult>("Result", ResultFieldSchema);
