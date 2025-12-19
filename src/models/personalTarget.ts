import { DataTypes } from "sequelize";
import sequelize from "../services/db";

const PersonalTarget = sequelize.define(
  "personal_target",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    target: DataTypes.STRING,
  },
  { timestamps: true }
);

export default PersonalTarget;
