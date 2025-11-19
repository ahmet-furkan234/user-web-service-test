import { AppError } from "../utils/app.error.js";
import type { IGenericResponse } from "../base/genericResponse.interface.js";
import type { Response } from "express";

export function globalErrorHandler(err: any, res: Response) {
  if (err instanceof AppError) {
    const response: IGenericResponse = {
      success: false,
      result: undefined,
      message: err.message,
      errorCode: err.statusCode,
    };
    return res.status(err.statusCode).json(response);
  }

  const response: IGenericResponse = {
    success: false,
    message: err.message,
    result: undefined,
    errorCode: 500,
  };
  return res.status(500).json(response);
}

export const asyncHandler = (fn: any) => (req: any, res: any, next: any) =>
  Promise.resolve(fn(req, res, next)).catch(next);
