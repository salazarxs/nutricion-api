import { Request, Response } from "express";
import foodService from "../services/food";

const foodController: {
  create: (req: Request, res: Response) => Promise<void>;
} = { create: async () => {} };

foodController.create = async (req: Request, res: Response) => {
  try {
    const { name, brand, isLiquid, isPublic, userId, ingredientList } =
      req.body;
    const newFood = await foodService.create({
      name,
      brand,
      isLiquid,
      isPublic,
      userId,
      ingredientList,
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
export default foodController;
