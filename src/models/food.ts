import { DataTypes } from "sequelize";
import sequelize from "../services/db";
import User from "./user";
const Food = sequelize.define(
  "foods",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    brand: DataTypes.STRING,
    isLiquid: DataTypes.BOOLEAN,
    isPublic: DataTypes.BOOLEAN,
  },
  { timestamps: true }
);

//Food.belongsTo(User, { foreignKey: "userId" });
export default Food;
