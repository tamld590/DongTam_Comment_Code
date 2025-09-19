import { Router } from "express";
import { asyncHandler } from "../../helpers/auth.helper";
import {
  restoreDeleteItem,
  createItem,
  deleteItem,
  getItemById,
  getResultByItemId,
  getItemStorage,
} from "../../controllers/item.controller";
// Xử lý các route liên quan đến item
const itemRouter = Router();

itemRouter.post("/item", asyncHandler(createItem));//Route tạo item
itemRouter.get("/item/storage", asyncHandler(getItemStorage));//Route lấy thông tin storage
itemRouter.get("/item/:id", asyncHandler(getItemById));//Route lấy thông tin item theo id
itemRouter.delete("/item/:id", asyncHandler(deleteItem));//Route xóa item
itemRouter.get("/item/:id/result", asyncHandler(getResultByItemId));//Route lấy thông tin result theo id item
itemRouter.put("/item/restore/:id", asyncHandler(restoreDeleteItem));//Route khôi phục item đã xóa

export default itemRouter;
