// services/auth.service.ts
import { User } from "../models/user.model";
import { generateToken } from "../utils/jwt";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}// Logic interface đăng ký tài khoản người dùng mới

interface LoginPayload {
  email: string;
  password: string;
}// Logic interface đăng nhập tài khoản người dùng

// Logic nghiệp vụ đăng ký cho người dùng
export const registerService = async ({
  name,
  email,
  password,
}: RegisterPayload) => {
  const existingUser = await User.findOne({ email }).lean();// Tìm kiếm user trong database
  if (existingUser) {
    throw new Error("EMAIL_EXISTS");// Nếu user đã tồn tại
  }

  const newUser = new User({ name, email, password });// Tạo user mới
  await newUser.save();// Lưu user vào database

  const token = await generateToken({
    id: newUser._id,
  });// Tạo token

  const { accessToken, refreshToken } = token ?? {};// Tách lấy access token và refresh token

  return {
    user: { name: newUser.name, email: newUser.email, role: newUser.role },// Trả về thông tin user
    accessToken,// Trả về access token
    refreshToken,// Trả về refresh token
  };
};

// Logic nghiệp vụ đăng nhập cho người dùng
export const loginService = async ({ email, password }: LoginPayload) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("EMAIL_NOT_FOUND");// Nếu user không tồn tại

  const isMatch = await user.comparePassword(password);// So sánh mật khẩu
  if (!isMatch) throw new Error("INVALID_PASSWORD");// Nếu mật khẩu không chính xác

  const token = await generateToken({
    id: user._id,
  });// Tạo token

  const { accessToken, refreshToken } = token ?? {};// Tách lấy access token và refresh token

  return {
    user: {
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      storageUse: user.storageUse,
    },// Trả về thông tin user
    accessToken,// Trả về access token
    refreshToken,// Trả về refresh token
  };
};
