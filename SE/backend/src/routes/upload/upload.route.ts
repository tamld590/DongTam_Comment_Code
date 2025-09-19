import { Router } from "express";
import multer from "multer";
import { uploadFile } from "../../controllers/upload.controller";
import { asyncHandler } from "../../helpers/auth.helper";
// Xử lý các route liên quan đến upload
const uploadRouter = Router();
const upload = multer({ storage: multer.memoryStorage() });//Tạo middleware multer để upload file

uploadRouter.post("/upload", upload.single("file"), asyncHandler(uploadFile));//Route xử lý upload file(single: chỉ 1 file)
//upload.single("file") chỉ nhận được 1 file
//upload.array("file", 10) nhận được nhiều file cùng lúc với giới hạn là 10 file
export default uploadRouter;
