import { Ingredient } from "./ingredient";

export interface Food {
  readonly id: number;
  name: string;
  brand?: string;
  isLiquid: boolean;
  isPublic: boolean;
  userId: number;
  ingredientList: IngredientWhithQuantity[];
}

export interface IngredientWhithQuantity extends Ingredient {
  quantity: number;
}
