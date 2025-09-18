import { User } from "../models/user.model";
//Logic nghiệp vụ cho người dùng
export const UserService = {
  getMe: async (userId: string) => {
    const user = await User.findById(userId).select("-password").lean();// tìm kiếm user thông qua id người dùng
    return user;
  },
  updateMe: async (userId: string, updateData: any) => {
    return await User.findOneAndUpdate(
      {
        _id: userId,
      },
      { $set: updateData },
      { new: true }
    );// cập nhật thông tin user thông qua id người dùng
  },
};
