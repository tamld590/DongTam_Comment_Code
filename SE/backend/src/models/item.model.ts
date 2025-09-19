// models/item.model.ts
import { Schema, model } from "mongoose";
//Khởi tạo schema
const ItemSchema = new Schema(
  {
    project: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    fileName: {
      type: String,
      required: true,
    },
    file: {
      type: String,
      required: true,
    },
    fileImage: {
      type: [String],
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    pages: Number,
    status: {
      type: String,
      enum: ["pending", "success", "fail"],
      default: "pending",
    },
    isEdited: {
      type: Boolean,
      default: false,
    },
    isDelete: {
      type: Boolean,
      default: false,
    },
    deleteDate: {
      type: Date,
    },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    modelResponseRaw: {
      type: Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);
//export collection cho Item ra database
export const Item = model("Item", ItemSchema);
