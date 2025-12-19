import Food from "../models/food";
import { Food as FoodType } from "../types/food";

const foodService: {
  create: (food: FoodType) => Promise<boolean>;
  getById: () => Promise<FoodType | null>;
  getAll: () => Promise<FoodType[] | []>;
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
      food.ingredientList.map(async (ingredient) => {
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
export default foodService;
