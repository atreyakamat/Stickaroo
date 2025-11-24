import type { AnyZodObject } from 'zod';
import type { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';

export const validateBody = (schema: AnyZodObject): RequestHandler => {
  return async (req, res, next) => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      res.status(StatusCodes.BAD_REQUEST).json({ success: false, error });
    }
  };
};
