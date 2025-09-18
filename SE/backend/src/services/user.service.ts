import { User } from "../models/user.model";

export const UserService = {
  getMe: async (userId: string) => {
    const user = await User.findById(userId).select("-password").lean();
    return user;
  },
  updateMe: async (userId: string, updateData: any) => {
    return await User.findOneAndUpdate(
      {
        _id: userId,
      },
      { $set: updateData },
      { new: true }
    );
  },
};
