import { DataTypes } from "sequelize";
import sequelize from "../services/db";

const Genre = sequelize.define(
  "genre",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    genre: DataTypes.STRING,
  },
  { timestamps: true }
);
export default Genre;
