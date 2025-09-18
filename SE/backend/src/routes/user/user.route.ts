import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../helpers/auth.helper";
import { getUser, updateUser } from "../../controllers/user.controller";

const userRouter = Router();
userRouter.use(authenticate);
userRouter.get("/me", asyncHandler(getUser));
userRouter.put("/me/:id", asyncHandler(updateUser));

export default userRouter;
