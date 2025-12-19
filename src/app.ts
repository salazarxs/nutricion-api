import Express, { Request } from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/user";
import cookie from "cookie-parser";
import ingredientRouter from "./routes/ingredient";
import encryptionService from "./services/encryption";
import userService from "./services/user";
import foodRouter from "./routes/food";

dotenv.config();
const app = Express();

app.set("port", process.env.PORT || 8080);
app.use(cors());
app.use(Express.json());
app.use(cookie());

app.get("/alive", (req, res) => {
  res.status(200).json({ message: "Alive :)" });
});
app.use("/api/v1", userRouter);

app.use(async (req: Request, res, next) => {
  try {
    const { token } = req.cookies;
    const { email } = await encryptionService.validateJWT(token);
    if (!email) {
      res.sendStatus(403);
      return;
    }
    req.email = email as string;
    const userId = await userService.getId(email as string);
    if (!userId) {
      res.sendStatus(403);
      return;
    }
    req.userId = userId;
    next();
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
    return;
  }
});
app.use("/api/v1", ingredientRouter);
app.use("/api/v1", foodRouter);
export default app;
