import { Router } from "express";
import multer from "multer";
import { uploadFile } from "../../controllers/upload.controller";
import { asyncHandler } from "../../helpers/auth.helper";

const uploadRouter = Router();// router upload
const upload = multer({ storage: multer.memoryStorage() });// middleware upload file
// route upload file xử lý bất đồng bộ
uploadRouter.post("/upload", upload.single("file"), asyncHandler(uploadFile));

export default uploadRouter;
