import { Router } from "express";
import ingredientController from "../controllers/ingredient";

const ingredientRouter = Router();
ingredientRouter.post("/ingredient", ingredientController.create);
ingredientRouter.get("/ingredient/:id", ingredientController.getById);
ingredientRouter.get("/ingredient", ingredientController.getList);
ingredientRouter.put("/ingredient", ingredientController.update);
ingredientRouter.delete("/ingredient/:id", ingredientController.delete);
export default ingredientRouter;
