import { Request, Response, NextFunction, RequestHandler } from "express";
// xử lý bất đồng bộ và lỗi mà ko cần dùng try catch liên tục trong các controller cho các router
export const asyncHandler =
  (
    fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
  ): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next); 
  };
