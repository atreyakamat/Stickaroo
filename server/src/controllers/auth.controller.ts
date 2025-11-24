import { StatusCodes } from 'http-status-codes';
import type { RequestHandler } from 'express';
import { catchAsync } from '../utils/catchAsync.js';
import { registerUser, loginUser } from '../services/auth.service.js';
import { generateToken } from '../utils/token.js';
import type { AuthenticatedRequest } from '../types/express.js';

export const register: RequestHandler = catchAsync(async (req, res) => {
  const { username, email, password } = req.body;
  const { user, token } = await registerUser(username, email, password);
  res.status(StatusCodes.CREATED).json({ success: true, data: { user, token } });
});

export const login: RequestHandler = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await loginUser(email, password);
  res.status(StatusCodes.OK).json({ success: true, data: { user, token } });
});

export const logout: RequestHandler = (_req, res) => {
  res.status(StatusCodes.OK).json({ success: true, message: 'Logged out' });
};

export const me: RequestHandler = (req: AuthenticatedRequest, res) => {
  res.status(StatusCodes.OK).json({ success: true, data: req.user });
};

export const refresh: RequestHandler = (req: AuthenticatedRequest, res) => {
  const token = generateToken({ id: req.user!.id });
  res.status(StatusCodes.OK).json({ success: true, data: { token } });
};
