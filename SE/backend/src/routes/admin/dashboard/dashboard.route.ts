import { Router } from "express";
import { asyncHandler } from "../../../helpers/auth.helper";
import { getStatistic } from "../../../controllers/admin/dashboard.controller";
const dashboardRouter = Router();
// route lấy thông tin thống kê xử lý bất đồng bộ
dashboardRouter.get("/statistic", asyncHandler(getStatistic));

export default dashboardRouter;
