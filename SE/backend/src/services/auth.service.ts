// services/auth.service.ts
import { User } from "../models/user.model";
import { generateToken } from "../utils/jwt";

// Định nghĩa interface cho dữ liệu đăng ký
interface RegisterPayload {
  name: string;     // Tên người dùng
  email: string;    // Email đăng ký
  password: string; // Mật khẩu (sẽ được mã hóa trước khi lưu vào database)
}

// Định nghĩa interface cho dữ liệu đăng nhập
interface LoginPayload {
  email: string;    // Email đăng nhập
  password: string; // Mật khẩu (sẽ được so sánh với mật khẩu đã mã hóa trong database)
}

/**
 * Dịch vụ đăng ký tài khoản người dùng mới
 * @param name - Tên người dùng
 * @param email - Email đăng ký (phải là duy nhất)
 * @param password - Mật khẩu (sẽ được mã hóa trước khi lưu)
 * @returns Thông tin người dùng và token xác thực
 * @throws Nếu email đã tồn tại trong hệ thống
 */
export const registerService = async ({
  name,
  email,
  password,
}: RegisterPayload) => {
  // Kiểm tra xem email đã tồn tại trong hệ thống chưa
  const existingUser = await User.findOne({ email }).lean();
  if (existingUser) {
    throw new Error("EMAIL_EXISTS"); // Ném lỗi nếu email đã được sử dụng
  }

  // Tạo mới người dùng với thông tin được cung cấp
  const newUser = new User({ name, email, password });
  await newUser.save(); // Lưu thông tin người dùng vào database

  // Tạo token xác thực cho người dùng mới
  const token = await generateToken({
    id: newUser._id,
  });

  // Trích xuất access token và refresh token từ kết quả
  const { accessToken, refreshToken } = token ?? {};

  // Trả về thông tin người dùng và token
  return {
    user: { 
      name: newUser.name, 
      email: newUser.email, 
      role: newUser.role 
    },
    accessToken,
    refreshToken,
  };
};

/**
 * Dịch vụ đăng nhập người dùng
 * @param email - Email đăng nhập
 * @param password - Mật khẩu đăng nhập
 * @returns Thông tin người dùng và token xác thực
 * @throws Nếu email không tồn tại hoặc mật khẩu không đúng
 */
export const loginService = async ({ email, password }: LoginPayload) => {
  // Tìm kiếm người dùng theo email
  const user = await User.findOne({ email });
  if (!user) throw new Error("EMAIL_NOT_FOUND"); // Báo lỗi nếu không tìm thấy email

  // So sánh mật khẩu nhập vào với mật khẩu đã mã hóa trong database
  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error("INVALID_PASSWORD"); // Báo lỗi nếu mật khẩu không khớp

  // Tạo token xác thực mới cho phiên đăng nhập
  const token = await generateToken({
    id: user._id,
  });

  // Trích xuất access token và refresh token
  const { accessToken, refreshToken } = token ?? {};

  // Trả về thông tin người dùng và token
  return {
    user: {
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,        // Ảnh đại diện của người dùng
      storageUse: user.storageUse, // Dung lượng lưu trữ đã sử dụng
    },
    accessToken,   // Token để xác thực các yêu cầu tiếp theo
    refreshToken,  // Token để làm mới access token khi hết hạn
  };
};
