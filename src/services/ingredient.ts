import { Op } from "sequelize";
import Ingredient from "../models/ingredient";
import { Ingredient as IngredientType } from "../types/ingredient";

const ingredientService: {
  create: (ingredient: IngredientType) => Promise<boolean>;
  getById: (
    ingredientId: number,
    userId: number
  ) => Promise<IngredientType | null>;
  getList: (
    userId: number,
    includePublic: boolean
  ) => Promise<IngredientType[] | []>;
  update: (ingredient: IngredientType) => Promise<boolean>;
  delete: (ingredientId: number) => Promise<boolean>;
} = {
  create: async () => false,
  getById: async () => null,
  getList: async () => [],
  update: async () => false,
  delete: async () => false,
};

ingredientService.create = async (ingredient: IngredientType) => {
  try {
    const newIngredient = await Ingredient.create({
      ...ingredient,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
    });
    if (!newIngredient) return false;
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};
ingredientService.getById = async (ingredientId: number, userId: number) => {
  try {
    const ingredient = await Ingredient.findOne({
      where: { id: ingredientId, userId },
    });
    if (!ingredient) return null;
    return ingredient.dataValues;
  } catch (error) {
    console.error(error);
    return null;
  }
};
ingredientService.getList = async (userId: number, includePublic: boolean) => {
  try {
    if (includePublic) {
      const ingredientList: unknown = await Ingredient.findAll({
        where: { [Op.or]: [{ userId }, { isPublic: true }] },
      });
      return ingredientList as IngredientType[];
    }
    const ingredientList: unknown = await Ingredient.findAll({
      where: { userId: userId },
    });
    return ingredientList as IngredientType[];
  } catch (error) {
    console.error(error);
    return [];
  }
};
ingredientService.update = async (ingredient: IngredientType) => {
  try {
    const newIngredient = await Ingredient.update(
      {
        ...ingredient,
        id: undefined,
        createdAt: undefined,
        updatedAt: undefined,
      },
      { where: { id: ingredient.id } }
    );
    if (!newIngredient) return false;
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};
ingredientService.delete = async (ingredientId: number) => {
  try {
    const ingredient = await Ingredient.destroy({
      where: { id: ingredientId },
    });
    if (!ingredient) return false;
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};
export default ingredientService;
