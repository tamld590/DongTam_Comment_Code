import { Request, Response } from "express";
import { ResultService } from "../services/result.service";
import { Item } from "../models/item.model";
//thay đổi kết quả thu được
export const updateResult = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { name, value } = req.body;

    const updateData = {
      editedName: name,
      editedValue: value,
      isEdit: true,
    };
    console.log(updateData);
    // Cập nhật result
    const result = await ResultService.update(id, updateData);// thay đổi kết quả thu được
    console.log(result)
    if (!result) return res.status(404).json({ message: "Not found" });

    // Cập nhật item tương ứng
    await Item.updateOne({ _id: result.item }, { $set: { isEdited: true } });// thay đổi thông tin item tương ứng

    res.json(result);
  } catch (err) {
    console.error("updateResult error:", err);
    res.status(500).json({ message: "Server Internal Error" });
  }
};
