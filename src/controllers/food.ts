import { Request, Response } from "express";
import foodService from "../services/food";

const foodController: {
  create: (req: Request, res: Response) => Promise<void>;
  getFoodList: (req: Request, res: Response) => Promise<void>;
} = { create: async () => {}, getFoodList: async () => {} };

foodController.create = async (req: Request, res: Response) => {
  try {
    const { name, brand, isLiquid, isPublic, userId, ingredients } = req.body;
    const newFood = await foodService.create({
      name,
      brand,
      isLiquid,
      isPublic,
      userId,
      ingredients,
      id: 0,
    });
    if (!newFood) {
      res.sendStatus(500);
      return;
    }
    res.sendStatus(201);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};
foodController.getFoodList = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { includePublic } = req.query;
    const foodList = await foodService.getAll(
      parseInt(userId),
      includePublic === "true"
    );
    res.status(200).json({ foodList });
    return;
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
};

export default foodController;
