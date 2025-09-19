import mongoose, { model, Schema } from "mongoose";

export interface ISetting extends Document {
  maxStorage: number;
}

//khởi tạo schema cho collection Setting
const SettingSchema = new mongoose.Schema<ISetting>({
  maxStorage: {
    type: Schema.Types.Number,
    required: true,
    default: 5, // default 5 GB for each user
  },
});

//export collection cho Setting ra database
export const Setting = model<ISetting>("Setting", SettingSchema);
