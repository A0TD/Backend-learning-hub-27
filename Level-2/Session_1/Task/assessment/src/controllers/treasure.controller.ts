import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  // TODO: read optional req.query.category
  // TODO: build filter; Treasure.find(filter)
  // TODO: 200 { message, treasures }
  //throw new Error("Not implemented");
  const { category } = req.query;
  const filter = {
    category,
  };
  try {
    const treasures = await Treasure.find(filter);

    return res.status(200).send({
      success: true,
      message: "Treasures retrieved successfully",
      treasures,
    });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "An error occured." });
  }
};

export const createTreasure = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  // TODO: Treasure.create(...)
  // TODO: 201 { message, treasure }
  // TODO: wrap in try/catch -> 500
  //throw new Error("Not implemented");
  const { name, category, value, description } = req.body;
  try {
    const treasure = await Treasure.create({
      name,
      category,
      value,
      description,
    });

    return res.status(201).send({
      success: true,
      message: "Treasure created successfully.",
      treasure,
    });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "An error occured." });
  }
};

// BONUS
export const getTreasureById = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  // throw new Error("Not implemented");
  const { id } = req.params;

  try {
    const treasure = await Treasure.findById(id);
    if (!treasure) {
      return res
        .status(404)
        .send({ success: false, message: "Treasure not found." });
    }

    return res.status(200).send({
      success: true,
      message: "Treasure retrieved successfully.",
      treasure,
    });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "An error occured." });
  }
};
