import { DataTypes } from "sequelize";
import sequelize from "../services/db";
import Food from "./food";
import Ingredient from "./ingredient";

const FoodIngredient = sequelize.define(
  "foodIngredient",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    quantity: DataTypes.FLOAT,
  },
  { timestamps: true }
);

/*Food.belongsToMany(Ingredient, {
  through: FoodIngredient,
  foreignKey: "food_id",
});
Ingredient.belongsToMany(Food, {
  through: FoodIngredient,
  foreignKey: "ingredient_id",
});*/

export default FoodIngredient;
