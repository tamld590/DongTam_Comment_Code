import express from "express";
import { login, register } from "../../controllers/auth.controller";
import { asyncHandler } from "../../helpers/auth.helper";

const authRouter = express.Router();

authRouter.post("/register", asyncHandler(register));
authRouter.post("/login", asyncHandler(login));

export default authRouter;
