import { Router } from "express";
import authRouter from "./auth/auth.routes";
import userRouter from "./user/user.route";
import projectRouter from "./project/project.route";
import itemRouter from "./item/item.route";
import uploadRouter from "./upload/upload.route";
import adminRouter from "./admin";
import resultRouter from "./result/result.route";
// Xử lý các route liên quan đến các routes chính
const router = Router();

router.use(authRouter);//Route authentication
router.use(userRouter);//Route user
router.use(resultRouter);//Route result
router.use(projectRouter);//Route project
router.use(itemRouter);//Route item
router.use(uploadRouter);//Route upload
router.use("/admin", adminRouter);//Route admin

export default router;
