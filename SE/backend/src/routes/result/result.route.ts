import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../helpers/auth.helper";
import { updateResult } from "../../controllers/result.controller";

const resultRouter = Router();
resultRouter.use(authenticate);
resultRouter.put("/result/:id", asyncHandler(updateResult));

export default resultRouter;
