import { Router } from "express";
import { asyncHandler } from "../../helpers/auth.helper";
import { createItem, deleteItem, getItemById, getResultByItemId } from "../../controllers/item.controller";

const itemRouter = Router();

itemRouter.post("/item", asyncHandler(createItem));
itemRouter.get("/item/:id", asyncHandler(getItemById));
itemRouter.delete("/item/:id", asyncHandler(deleteItem));
itemRouter.get("/item/:id/result", asyncHandler(getResultByItemId))

export default itemRouter;