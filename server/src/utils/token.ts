import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const generateToken = (payload: object, expiresIn = env.jwtExpiresIn) => {
  return jwt.sign(payload, env.jwtSecret, { expiresIn });
};

export const verifyToken = <T>(token: string) => {
  return jwt.verify(token, env.jwtSecret) as T;
};
