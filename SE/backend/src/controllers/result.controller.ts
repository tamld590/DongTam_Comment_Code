import { Request, Response } from "express";
import { ResultService } from "../services/result.service";
import { Item } from "../models/item.model";
/**
 * Cập nhật kết quả
 */
export const updateResult = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;//Lấy id từ params
    const { name, value } = req.body;//Lấy name và value từ body

    const updateData = {
      editedName: name,//Cập nhật tên
      editedValue: value,//Cập nhật giá trị
      isEdit: true,//Cập nhật isEdit
    };//Tạo updateData
    console.log(updateData);//In ra updateData
    /**
     * Cập nhật result
     */
    const result = await ResultService.update(id, updateData);//Cập nhật result
    console.log(result)//In ra result
    if (!result) return res.status(404).json({ message: "Not found" });//Trả về not found nếu không tìm thấy result

    /**
     * Cập nhật item tương ứng
     */
    await Item.updateOne({ _id: result.item }, { $set: { isEdited: true } });//Cập nhật item tương ứng

    res.json(result);//Trả về result
  } catch (err) {
    console.error("updateResult error:", err);//In ra lỗi
    res.status(500).json({ message: "Server Internal Error" });//Trả về server internal error
  }
};
