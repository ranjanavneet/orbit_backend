import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '@config';

export const generateToken = (payload: object): string => {
  const options: SignOptions = {
    expiresIn: env.JWT.EXPIRES_IN as `${number}${"s" | "m" | "h" | "d" | "w" | "y"}`,
  };

  return jwt.sign(payload, env.JWT.SECRET, options);
};