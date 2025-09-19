import { Result } from "../models/result.model";

/**
 * Dịch vụ quản lý kết quả xử lý
 */
export const ResultService = {
  /**
   * Cập nhật thông tin kết quả
   * @param id - ID của bản ghi kết quả cần cập nhật
   * @param updateData - Đối tượng chứa dữ liệu cần cập nhật
   * @returns Bản ghi kết quả sau khi đã cập nhật
   * @description
   * - Tìm và cập nhật bản ghi kết quả theo ID
   * - Sử dụng {new: true} để trả về bản ghi đã được cập nhật
   */
  update: async (id: string, updateData: any) => {
    return await Result.findOneAndUpdate(
      {
        _id: id, // Điều kiện tìm kiếm: ID của bản ghi kết quả
      },
      {
        $set: updateData, // Dữ liệu cần cập nhật
      },
      { new: true } // Tùy chọn: trả về bản ghi đã được cập nhật
    );//Tìm và cập nhật bản ghi kết quả
  },//Xử lý logic nghiệp vụ cập nhật thông tin kết quả
};
