import type { Request } from 'express';
import type { IUserDocument } from '../models/User.model.js';

export interface AuthenticatedRequest extends Request {
  user?: IUserDocument;
}
