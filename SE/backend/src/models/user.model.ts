import mongoose from "mongoose";
import bcrypt from "bcrypt";
//khởi tạo interface cho collection User
export interface IUser extends Document {
  name: string;
  email: string;
  avatar: string;
  password: string;
  role: string;
  storageUse: number;
  comparePassword(password: string): Promise<boolean>;
}

//khởi tạo schema cho collection User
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

//thêm middleware mã hóa password trước khi save vào database
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

//thêm method comparePassword để so sánh password
UserSchema.methods.comparePassword = async function (
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, this.password);
};
//export collection cho User ra database
export const User = mongoose.model("User", UserSchema);
