import { Router } from "express";
import userController from "../controllers/user";

const userRouter = Router();
userRouter.post("/user/register", userController.register);
userRouter.post("/user/login", userController.login);
export default userRouter;
