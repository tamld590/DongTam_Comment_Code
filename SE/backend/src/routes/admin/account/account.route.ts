import { Router } from "express";
import { asyncHandler } from "../../../helpers/auth.helper";
import { getAllAccounts, getProjectById , getTopUsersByStorage} from "../../../controllers/admin/account.controller";
//Import controller
const accountRouter = Router();//Tạo router
//Tạo route
accountRouter.get("/accounts", asyncHandler(getAllAccounts));
accountRouter.get("/project/:id", asyncHandler(getProjectById));
accountRouter.get("/accounts/top-storage", asyncHandler(getTopUsersByStorage));
export default accountRouter;
