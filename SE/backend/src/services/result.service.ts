import { Result } from "../models/result.model";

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
  },
};
