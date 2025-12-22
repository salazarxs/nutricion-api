import { Router } from "express";
import foodController from "../controllers/food";

const foodRouter = Router();
foodRouter.post("/food", foodController.create);
foodRouter.get("/food/:userId", foodController.getFoodList);
export default foodRouter;
