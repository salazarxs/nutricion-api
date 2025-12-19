import { DataTypes } from "sequelize";
import sequelize from "../services/db";

const ActivityType = sequelize.define(
  "activity_type",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
  },
  { timestamps: true }
);
export default ActivityType;
