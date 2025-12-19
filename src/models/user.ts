import { DataTypes } from "sequelize";
import sequelize from "../services/db";
import HeightType from "./heightType";
import Genre from "./Genre";
import WeightType from "./weightType";
import ActivityType from "./activityType";
import PersonalTarget from "./personalTarget";
import Ingredient from "./ingredient";

const User = sequelize.define(
  "user",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    bornDate: DataTypes.DATEONLY,
    height: DataTypes.FLOAT,
    weight: DataTypes.FLOAT,
    totalCalories: DataTypes.FLOAT,
  },
  { timestamps: true }
);

// Relaciones de User
/*User.belongsTo(HeightType, { foreignKey: "heightType_Id" });
User.belongsTo(WeightType, { foreignKey: "weightType_Id" });
User.belongsTo(Genre, { foreignKey: "genre_id" });
User.belongsTo(ActivityType, { foreignKey: "activityType_id" });
User.belongsTo(PersonalTarget, { foreignKey: "personalTarget_id" });
*/
export default User;
