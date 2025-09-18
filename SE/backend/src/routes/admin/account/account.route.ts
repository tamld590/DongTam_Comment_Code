import { Router } from "express";
import { asyncHandler } from "../../../helpers/auth.helper";
import { getAllAccounts } from "../../../controllers/admin/account.controller";

const accountRouter = Router();// router tài khoản
// route lấy danh sách user xử lý bất đồng bộ
accountRouter.get("/accounts", asyncHandler(getAllAccounts));

export default accountRouter;
