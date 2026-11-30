import jsonwebtoken from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
  // throw new Error("Not implemented");
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("No JWT secret set.");
  }
  const token: string = jsonwebtoken.sign(payload, secret, { expiresIn: "1h" });
  return token;
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  // TODO: throw if invalid/expired
  //throw new Error("Not implemented");
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("No JWT secret set.");
  }
  try {
    const payload: TokenPayload = jsonwebtoken.verify(
      token,
      secret,
    ) as TokenPayload;
    return payload;
  } catch (err) {
    throw new Error("Invalid/Expired Token");
  }
};
