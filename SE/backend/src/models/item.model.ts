import { Schema, model } from "mongoose";
// định nghĩa schema cho item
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
    modelResponseRaw: {
      type: Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);
// export collection Item ra để sử dụng
export const Item = model("Item", ItemSchema);
