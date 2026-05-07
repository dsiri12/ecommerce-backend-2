import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
};


// GET http://localhost:3000/api/products2134

// {
//   "success": false,
//   "message": "Route /api/products2134 not found"
// }