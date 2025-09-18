import mongoose from "mongoose";
import bcrypt from "bcrypt";

export interface IUser extends Document {
  name: string;
  email: string;
  avatar: string;
  password: string;
  role: string;
  storageUse: number;
  comparePassword(password: string): Promise<boolean>;
}

// Declare the Schema of the Mongo model
const UserSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    avatar: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "001", // 000 is Root Admin and 001 is User
    },
    storageUse: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);
// middleware mã hóa mật khẩu trước khi lưu vào database
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);// tạo salt
  this.password = await bcrypt.hash(this.password, salt);// mã hóa mật khẩu
  next();
});
// method so sánh mật khẩu
UserSchema.methods.comparePassword = async function (
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, this.password);// so sánh mật khẩu
};
// export collection User ra để sử dụng
export const User = mongoose.model("User", UserSchema);
