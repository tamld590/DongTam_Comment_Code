import { Router } from "express";
import {
  adminAuthenticate,
  authenticate,
} from "../../middlewares/auth.middleware";
import dashboardRouter from "./dashboard/dashboard.route";
import accountRouter from "./account/account.route";
import settingRouter from "./setting/setting.route";

const adminRouter = Router();
// middleware xác thực người dùng
adminRouter.use(authenticate);
// middleware xác thực quản trị viên
adminRouter.use(adminAuthenticate);
// route dashboard
adminRouter.use(dashboardRouter);
// route tài khoản
adminRouter.use(accountRouter);
// route setting
adminRouter.use(settingRouter);

export default adminRouter;
