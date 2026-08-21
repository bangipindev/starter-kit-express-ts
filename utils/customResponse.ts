import { Response, NextFunction } from "express";

class CustomError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

class CustomResponse {
  static SendResponseSuccess(
    res: Response,
    data: any = null,
    message: string = "Success",
    statusCode: number = 200,
    meta?: Record<string, number>
  ): Response {
    const response: Record<string, any> = {
      success: true,
      message,
      data,
    };

    if (meta) {
      Object.assign(response, meta);
    }

    return res.status(statusCode).json(response);
  }

  static SendResponseError(
    res: Response,
    error: string = "Server Error",
    statusCode: number = 500
  ): Response {
    return res.status(statusCode).json({
      success: false,
      error,
    });
  }

  static ErrorHandler(
    err: any,
    req: any,
    res: Response,
    next: NextFunction
  ): void {
    let error = { ...err };
    error.message = err.message;

    if (err.code === 11000) {
      const message = "Duplication field value entered";
      error = new CustomError(message, 400);
    }

    if (err.name === "ValidationError") {
      const message = Object.values(err.errors!).map((val: any) => val.message);
      error = new CustomError(message.join(", "), 400);
    }

    CustomResponse.SendResponseError(
      res,
      error.message || "Server Error",
      error.statusCode || 500
    );
  }
}

export { CustomError };
export default CustomResponse;
