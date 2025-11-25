import type { ZodTypeAny, infer as ZodInfer } from 'zod';
import { ApiError } from './ApiError.js';
import { StatusCodes } from 'http-status-codes';

export const validate = async <Schema extends ZodTypeAny>(schema: Schema, payload: unknown): Promise<ZodInfer<Schema>> => {
  try {
    return await schema.parseAsync(payload);
  } catch (error) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Validation failed: ' + error);
  }
};
