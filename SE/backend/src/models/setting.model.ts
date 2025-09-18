import mongoose, { model, Schema } from "mongoose";

export interface ISetting extends Document {
  maxStorage: number;
}
// định nghĩa schema cho collection setting
const SettingSchema = new mongoose.Schema<ISetting>({
  maxStorage: {
    type: Schema.Types.Number,
    required: true,
    default: 5, // default 5 GB for each user
  },
});
// export collection Setting ra để sử dụng
export const Setting = model<ISetting>("Setting", SettingSchema);
