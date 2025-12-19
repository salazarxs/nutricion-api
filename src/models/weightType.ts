import { DataTypes } from "sequelize";
import sequelize from "../services/db";

const WeightType = sequelize.define(
  "weight_type",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    type: DataTypes.STRING,
  },
  { timestamps: true }
);

export default WeightType;
