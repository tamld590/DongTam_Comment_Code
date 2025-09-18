import { Router } from "express";
import authRouter from "./auth/auth.routes";
import userRouter from "./user/user.route";
import projectRouter from "./project/project.route";
import itemRouter from "./item/item.route";
import uploadRouter from "./upload/upload.route";
import adminRouter from "./admin";
import resultRouter from "./result/result.route";

const router = Router();
//router auth
router.use(authRouter);
//router user
router.use(userRouter);
//router result
router.use(resultRouter);
//router project
router.use(projectRouter);
//router item
router.use(itemRouter);
//router upload
router.use(uploadRouter);
//router admin
router.use("/admin", adminRouter);

export default router;
