import { DataTypes } from "sequelize";
import sequelize from "../services/db";

const HeightType = sequelize.define(
  "height_type",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    type: DataTypes.STRING,
  },
  { timestamps: true }
);
export default HeightType;
