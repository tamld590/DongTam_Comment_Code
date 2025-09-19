import { Router } from "express";
import {
  adminAuthenticate,
  authenticate,
} from "../../middlewares/auth.middleware";
import dashboardRouter from "./dashboard/dashboard.route";
import accountRouter from "./account/account.route";
import settingRouter from "./setting/setting.route";

// Xử lý các route liên quan đến các routes của admin
const adminRouter = Router();

adminRouter.use(authenticate);//Áp dụng middleware authentication cho tất cả các route của admin
adminRouter.use(adminAuthenticate);
adminRouter.use(dashboardRouter);
adminRouter.use(accountRouter);
adminRouter.use(settingRouter);

export default adminRouter;
