import { Request, Response } from "express";
import { User } from "../models/user.model";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/token";

export const register = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  // TODO: read name, email, password from req.body
  // TODO: missing fields -> 400
  // TODO: email already exists -> 400
  // TODO: hash password with bcrypt (10 rounds)
  // TODO: User.create(...)
  // TODO: 201 { message: "User registered successfully" }
  // TODO: wrap in try/catch -> 500
  // throw new Error("Not implemented");
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).send({
      success: false,
      message: "Invalid body.\nname,email, and password required.",
    });
  }
  try {
    const isDuplicateEmail = await User.findOne({ email });

    if (isDuplicateEmail) {
      return res
        .status(400)
        .send({ success: false, message: "Email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).send({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "An error occured." });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read email, password from req.body
  // TODO: find user by email; not found -> 401 "Invalid credentials"
  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
  // TODO: generateToken({ id, email, role })
  // TODO: 200 { token }
  // TODO: wrap in try/catch -> 500
  // throw new Error("Not implemented");
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({
      success: false,
      message: "Invalid body.\nemail and password required.",
    });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .send({ success: false, message: "Invalid credentials" });
    }

    const isCorrectPassword = await bcrypt.compare(password, user.password);
    if (!isCorrectPassword) {
      return res
        .status(401)
        .send({ success: false, message: "Invalid credentials" });
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const token = generateToken(payload);

    return res.status(200).send({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "An error occured." });
  }
};
