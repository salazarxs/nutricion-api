// IMPORTAR MODELOS (solo imports)
import ActivityType from "./activityType";
import Food from "./food";
import FoodIngredient from "./foodIngredient";
import Genre from "./Genre";
import HeightType from "./heightType";
import Ingredient from "./ingredient";
import PersonalTarget from "./personalTarget";
import User from "./user";
import WeightType from "./weightType";

/* =========================
   RELACIONES
   ========================= */

// ---------- FOOD ----------
Food.belongsTo(User, {
  foreignKey: "userId",
});

Food.belongsToMany(Ingredient, {
  through: FoodIngredient,
  as: "ingredients",
  foreignKey: "foodId",
});

// ---------- INGREDIENT ----------
Ingredient.belongsToMany(Food, {
  through: FoodIngredient,
  as: "foods",
  foreignKey: "ingredientId",
});

Ingredient.belongsTo(User, {
  foreignKey: "userId",
});

// ---------- USER ----------
User.belongsTo(HeightType, {
  foreignKey: "heightTypeId",
});

User.belongsTo(WeightType, {
  foreignKey: "weightTypeId",
});

User.belongsTo(Genre, {
  foreignKey: "genreId",
});

User.belongsTo(ActivityType, {
  foreignKey: "activityTypeId",
});

User.belongsTo(PersonalTarget, {
  foreignKey: "personalTargetId",
});
