import { Router } from "express";
import { asyncHandler } from "../../../helpers/auth.helper";
import { getBarChartData, getDonutChartData, getStatistic } from "../../../controllers/admin/dashboard.controller";
// Xử lý các route liên quan đến dashboard của admin
const dashboardRouter = Router();

dashboardRouter.get("/statistic", asyncHandler(getStatistic))//Route lấy thông tin thống kê
dashboardRouter.get("/account_and_project", asyncHandler(getBarChartData))//Route lấy thông tin account và project
dashboardRouter.get("/project/status", asyncHandler(getDonutChartData))//Route lấy thông tin status của project
export default dashboardRouter;
