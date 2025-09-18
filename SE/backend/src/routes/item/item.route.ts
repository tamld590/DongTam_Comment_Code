import { Router } from "express";
import { asyncHandler } from "../../helpers/auth.helper";
import { createItem, deleteItem, getItemById, getResultByItemId } from "../../controllers/item.controller";

const itemRouter = Router();
// route tạo item xử lý bất đồng bộ
itemRouter.post("/item", asyncHandler(createItem));
// route lấy item theo id xử lý bất đồng bộ
itemRouter.get("/item/:id", asyncHandler(getItemById));
// route xóa item theo id xử lý bất đồng bộ
itemRouter.delete("/item/:id", asyncHandler(deleteItem));
// route lấy result theo item id xử lý bất đồng bộ
itemRouter.get("/item/:id/result", asyncHandler(getResultByItemId))

export default itemRouter;