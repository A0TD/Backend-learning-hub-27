import { Request, Response, NextFunction } from "express";

export const validateTreasure = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // TODO: check name (string), category (string), value (number) exist and have the right types
  // TODO: if invalid -> 400 { message: "Invalid treasure data" }
  // TODO: otherwise next()
  //throw new Error("Not implemented");
  const { name, category, value } = req.body;
  if (!name || !category || !value) {
    res.status(400).send({
      success: false,
      message:
        "Invalid treasure data.\nname, category, and value are required.",
    });
    return;
  }
  if (typeof name !== "string") {
    res.status(400).send({
      success: false,
      message: "Invalid treasure data.\nname must be string.",
    });
    return;
  }
  if (typeof category !== "string") {
    res.status(400).send({
      success: false,
      message: "Invalid treasure data.\ncategory must be string.",
    });
    return;
  }
  if (typeof value !== "number") {
    res.status(400).send({
      success: false,
      message: "Invalid treasure data.\nvalue must be number.",
    });
    return;
  }
  next();
};
