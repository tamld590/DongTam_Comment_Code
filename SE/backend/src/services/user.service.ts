import { User } from "../models/user.model";
import bcrypt from "bcrypt";

/**
 * Dịch vụ quản lý thông tin người dùng
 */
export const UserService = {
  /**
   * Lấy thông tin cá nhân của người dùng hiện tại
   * @param userId - ID của người dùng cần lấy thông tin
   * @returns Thông tin người dùng (không bao gồm mật khẩu)
   */
  getMe: async (userId: string) => {
    // Tìm người dùng theo ID và loại bỏ trường password khỏi kết quả trả về
    const user = await User.findById(userId).select("-password").lean();
    return user;
  },

  /**
   * Cập nhật thông tin cá nhân của người dùng
   * @param userId - ID của người dùng cần cập nhật
   * @param updateData - Đối tượng chứa dữ liệu cần cập nhật
   * @returns Thông tin người dùng sau khi đã cập nhật
   * @description 
   * - Nếu có cập nhật mật khẩu, mật khẩu sẽ được mã hóa trước khi lưu vào database
   * - Sử dụng {new: true} để trả về bản ghi đã được cập nhật
   */
  updateMe: async (userId: string, updateData: any) => {
    // Kiểm tra nếu có cập nhật mật khẩu
    if (updateData.password) {
      // Tạo muối (salt) để mã hóa mật khẩu
      const salt = await bcrypt.genSalt(10);
      // Mã hóa mật khẩu với salt vừa tạo
      updateData.password = await bcrypt.hash(updateData.password, salt);
    }
    
    // Tìm và cập nhật thông tin người dùng
    return await User.findOneAndUpdate(
      {
        _id: userId, // Điều kiện tìm kiếm: ID người dùng
      },
      { $set: updateData }, // Dữ liệu cần cập nhật
      { new: true } // Tùy chọn: trả về bản ghi đã được cập nhật
    );
  },
};
