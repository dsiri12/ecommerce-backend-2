import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(err);

  // Custom app error
  if (err instanceof AppError) {
    const {statusCode, message} = err

    res.status(statusCode).json({
      success: false,
      message: message,
    });

    return;
  }

  // Unknown server error
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};