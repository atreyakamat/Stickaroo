import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const secret = env.jwtSecret as jwt.Secret;
const defaultOptions: jwt.SignOptions = {
  expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn']
};

export const generateToken = (payload: jwt.JwtPayload, options: jwt.SignOptions = {}) => {
  return jwt.sign(payload, secret, { ...defaultOptions, ...options });
};

export const verifyToken = <T>(token: string) => {
  return jwt.verify(token, secret) as T;
};
