import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ZodError } from 'zod';
import { logger } from '../config/logger';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  let message = error.message;

  if (error instanceof ZodError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = error.issues[0]?.message || 'Validation error';
  } else if (error.message.includes('not found')) {
    statusCode = StatusCodes.NOT_FOUND;
  }

  logger.error(
    {
      err: error,
      method: req.method,
      path: req.path,
      statusCode,
    },
    error.message,
  );

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(StatusCodes.NOT_FOUND).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
  });
};
