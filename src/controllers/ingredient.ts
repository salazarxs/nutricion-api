import { Request, Response } from "express";
import userService from "../services/user";
import ingredientService from "../services/ingredient";

const ingredientController: {
  create: (req: Request, res: Response) => Promise<void>;
  getById: (req: Request, res: Response) => Promise<void>;
  getList: (req: Request, res: Response) => Promise<void>;
  update: (req: Request, res: Response) => Promise<void>;
  delete: (req: Request, res: Response) => Promise<void>;
} = {
  create: async () => {},
  getById: async () => {},
  getList: async () => {},
  update: async () => {},
  delete: async () => {},
};
ingredientController.create = async (req: Request, res: Response) => {
  try {
    const email = req.email;
    const {
      name,
      brand,
      calories,
      proteines,
      carbohydrates,
      totalFats,
      fiber,
      isLiquid,
      isPublic,
    } = req.body;
    const ingredient = {
      name,
      brand,
      calories,
      proteines,
      carbohydrates,
      totalFats,
      fiber,
      isLiquid,
      isPublic,
      userId: 0,
    };
    const userId = await userService.getId(email as string);
    if (!userId) {
      res.sendStatus(400);
      return;
    }
    ingredient.userId = userId;
    const isCreated = ingredientService.create({
      ...ingredient,
      id: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    if (!isCreated) {
      res.sendStatus(500);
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
ingredientController.getById = async (req: Request, res: Response) => {
  try {
    const { userId } = req;
    const { id } = req.params;
    const ingredient = await ingredientService.getById(parseInt(id), userId);
    if (!ingredient) {
      res.sendStatus(404);
      return;
    }
    res.status(200).json({ ingredient });
    return;
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};
ingredientController.getList = async (req: Request, res: Response) => {
  try {
    const { userId } = req;
    const { includePublic } = req.query;
    const ingredientList = await ingredientService.getList(
      userId,
      includePublic === "true"
    );
    res.status(200).json({ ingredientList });
    return;
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};
ingredientController.update = async (req: Request, res: Response) => {
  try {
    const email = req.email;
    const {
      name,
      brand,
      calories,
      proteines,
      carbohydrates,
      totalFats,
      fiber,
      isLiquid,
      isPublic,
      id,
    } = req.body;
    const ingredient = {
      name,
      brand,
      calories,
      proteines,
      carbohydrates,
      totalFats,
      fiber,
      isLiquid,
      isPublic,
      userId: 0,
      id,
    };
    const userId = req.userId;
    ingredient.userId = userId;
    const isUpdated = ingredientService.update({
      ...ingredient,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    if (!isUpdated) {
      res.sendStatus(500);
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
ingredientController.delete = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const ingredient = await ingredientService.delete(parseInt(id));
    if (!ingredient) {
      res.sendStatus(404);
      return;
    }
    res.sendStatus(200);
    return;
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};
export default ingredientController;
