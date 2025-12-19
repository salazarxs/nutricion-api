import { Request, Response } from "express";
import userService from "../services/user";
import { User } from "../types/user";

const userController: {
  register: (req: Request, res: Response) => Promise<void>;
  login: (req: Request, res: Response) => Promise<void>;
} = {
  register: async () => {},
  login: async () => {},
};

userController.register = async (req: Request, res: Response) => {
  try {
    const {
      email,
      password,
      activityTypeId,
      bornDate,
      genreId,
      height,
      heightTypeId,
      targetTypeId,
      totalCalories,
      weight,
      weightTypeId,
    } = req.body as User;
    const user = {
      email,
      password,
      activityTypeId,
      bornDate,
      genreId,
      height,
      heightTypeId,
      targetTypeId,
      totalCalories,
      weight,
      weightTypeId,
    };
    const isRegistered = await userService.registerUser({
      ...user,
      id: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    if (!isRegistered) {
      res.sendStatus(400);
      return;
    }
    res.sendStatus(201);
    return;
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};

userController.login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.sendStatus(400);
      return;
    }

    const token = await userService.validateUser(email, password);
    if (token === null) {
      res.sendStatus(403);
      return;
    }
    const environment = process.env.NODE_ENV || "development";
    res.cookie("token", token, {
      domain:
        environment === "development"
          ? undefined
          : "nutricion.martin-salazar.dev",
      secure: environment !== "development",
      httpOnly: true,
      maxAge: 3600000 * 24 * 7,
    });
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};

export default userController;
