import { Request, Response, NextFunction } from "express";

export const logger = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // TODO: console.log method, url, and ISO timestamp
  // TODO: call next()
  //throw new Error("Not implemented");
  console.log(
    `${new Date().toISOString()}: Method:${req.method}, URL: ${req.url}`,
  );
  next();
};
