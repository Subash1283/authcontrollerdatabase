import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const secret = process.env.JWT_SECRET_KEY as string;
const expiresIn = process.env._EXPIRES || "2d";

export class JWT {
  generateToken(arg: { id: number | undefined; email: string | undefined; role: string | undefined; }): string {
    throw new Error("Method not implemented.");
  }
}

export const generateToken = (payload: any) => {
  const options: SignOptions = {
    expiresIn: parseInt(expiresIn),
  };
  return jwt.sign(payload, secret, options);
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, secret);
};
