import { User, type IUserDocument } from '../models/User.model.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { ApiError } from '../utils/ApiError.js';
import { StatusCodes } from 'http-status-codes';
import { generateToken } from '../utils/token.js';

export const registerUser = async (username: string, email: string, password: string) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(StatusCodes.CONFLICT, 'Email already in use');
  }
  const passwordHash = await hashPassword(password);
  const user = await User.create({ username, email, passwordHash });
  const token = generateToken({ id: user.id });
  return { user, token };
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne<IUserDocument>({ email });
  if (!user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid credentials');
  }
  const isValid = await comparePassword(password, user.passwordHash);
  if (!isValid) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid credentials');
  }
  const token = generateToken({ id: user.id });
  return { user, token };
};
