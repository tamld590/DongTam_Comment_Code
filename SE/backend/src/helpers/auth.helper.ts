import { Request, Response, NextFunction, RequestHandler } from "express";
//xử lý bất đồng bộ mà ko cần try catch liên tục cho các router (Bọc các hàm bất đồng bộ để xử lý lỗi tự động)
export const asyncHandler =
  (
    fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
  ): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next); 
  };
