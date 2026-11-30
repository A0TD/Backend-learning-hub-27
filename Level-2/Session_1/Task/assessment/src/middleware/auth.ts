import { Request, Response, NextFunction } from "express";
import { TokenPayload, verifyToken } from "../utils/token";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()
  //throw new Error("Not implemented");
  const authHeader = req.headers?.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).send({ success: false, message: "No token provided" });
    return;
  }

  const token = authHeader.split(" ")[1];

  req.user = verifyToken(token);
  next();
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()
    //throw new Error("Not implemented");
    const isAuthorized = req.user?.role === role;
    if (!isAuthorized) {
      res.status(403).send({ success: false, message: "Forbidden" });
      return;
    }
    next();
  };
};
