import { Op } from "sequelize";
import Food from "../models/food";
import { Food as FoodType } from "../types/food";
import Ingredient from "../models/ingredient";

const foodService: {
  create: (food: FoodType) => Promise<boolean>;
  getById: () => Promise<FoodType | null>;
  getAll: (userId: number, includePublic: boolean) => Promise<FoodType[] | []>;
} = {
  create: async () => false,
  getById: async () => null,
  getAll: async () => [],
};
foodService.create = async (food: FoodType) => {
  try {
    const { name, brand, isLiquid, isPublic, userId } = food;
    const newFood = await Food.create({
      name,
      brand,
      isLiquid,
      isPublic,
      userId,
    });
    if (!newFood) return false;
    console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(newFood)));

    await Promise.all(
      food.ingredients.map(async (ingredient) => {
        await (newFood as any).addIngredients(ingredient.id, {
          through: { quantity: ingredient.quantity },
        });
      })
    );

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

foodService.getAll = async (userId: number, includePublic: boolean) => {
  try {
    if (includePublic) {
      const foodList: unknown = await Food.findAll({
        where: {
          [Op.or]: [{ userId }, { isPublic: true }],
        },
        include: { model: Ingredient, as: "ingredients" },
      });
      return foodList as FoodType[];
    }
    const foodList: unknown = await Food.findAll({
      where: { userId },
      include: { model: Ingredient, as: "ingredients" },
    });
    console.log({ foodList });
    return foodList as FoodType[];
  } catch (error) {
    console.error(error);
    return [];
  }
};
export default foodService;
