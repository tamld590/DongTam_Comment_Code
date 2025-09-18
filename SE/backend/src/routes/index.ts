import { Router } from "express";
import authRouter from "./auth/auth.routes";
import userRouter from "./user/user.route";
import projectRouter from "./project/project.route";
import itemRouter from "./item/item.route";
import uploadRouter from "./upload/upload.route";
import adminRouter from "./admin";
import resultRouter from "./result/result.route";

const router = Router();

router.use(authRouter);
router.use(userRouter);
router.use(resultRouter);
router.use(projectRouter);
router.use(itemRouter);
router.use(uploadRouter);
router.use("/admin", adminRouter);

export default router;
