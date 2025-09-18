import { Result } from "../models/result.model";
// Cập nhật thông tin result thông qua id result
export const ResultService = {
  update: async (id: string, updateData: any) => {
    return await Result.findOneAndUpdate(
      {
        _id: id,
      },
      {
        $set: updateData,
      },
      { new: true }
    );
  },// cập nhật thông tin result thông qua id result
};
