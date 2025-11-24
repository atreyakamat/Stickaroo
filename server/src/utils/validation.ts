import type { AnyZodObject } from 'zod';
import { ApiError } from './ApiError.js';
import { StatusCodes } from 'http-status-codes';

export const validate = async <T>(schema: AnyZodObject, payload: unknown): Promise<T> => {
  try {
    return await schema.parseAsync(payload);
  } catch (error) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Validation failed: ' + error);
  }
};
