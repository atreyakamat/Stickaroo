import { StatusCodes } from 'http-status-codes';
import type { ErrorRequestHandler } from 'express';
import { ApiError } from '../utils/ApiError.js';
import { logger } from '../config/logger.js';

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err instanceof ApiError ? err.statusCode : StatusCodes.INTERNAL_SERVER_ERROR;
  const message = err instanceof ApiError ? err.message : 'Unexpected error';

  logger.error(err);
  res.status(status).json({ success: false, message });
};
