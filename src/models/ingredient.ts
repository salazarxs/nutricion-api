import { DataTypes } from "sequelize";
import sequelize from "../services/db";
import User from "./user";

const Ingredient = sequelize.define(
  "ingredient",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    brand: DataTypes.STRING,
    calories: DataTypes.FLOAT,
    proteines: DataTypes.FLOAT,
    carbohydrates: DataTypes.FLOAT,
    totalFats: DataTypes.FLOAT,
    fibers: DataTypes.FLOAT,
    isLiquid: DataTypes.BOOLEAN,
    isPublic: DataTypes.BOOLEAN,
  },
  { timestamps: true }
);

//Ingredient.belongsTo(User, { foreignKey: "userId" });
export default Ingredient;
