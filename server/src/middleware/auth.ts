import { StatusCodes } from 'http-status-codes';
import type { RequestHandler } from 'express';
import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/token.js';
import type { AuthenticatedRequest } from '../types/express.js';
import { User, type IUserDocument } from '../models/User.model.js';

export const authenticate: RequestHandler = async (req: AuthenticatedRequest, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, 'Authentication required'));
  }

  try {
    const token = header.split(' ')[1];
    const decoded = verifyToken<{ id: string }>(token);
    const user = await User.findById<IUserDocument>(decoded.id);
    if (!user) {
      return next(new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid token'));
    }
    req.user = user;
    next();
  } catch (error) {
    next(new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid or expired token'));
  }
};
