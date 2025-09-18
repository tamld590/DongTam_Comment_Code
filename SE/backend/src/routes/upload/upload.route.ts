import { Router } from "express";
import multer from "multer";
import { uploadFile } from "../../controllers/upload.controller";
import { asyncHandler } from "../../helpers/auth.helper";

const uploadRouter = Router();
const upload = multer({ storage: multer.memoryStorage() });

uploadRouter.post("/upload", upload.single("file"), asyncHandler(uploadFile));

export default uploadRouter;
