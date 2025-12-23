import Express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/user";
import cookie from "cookie-parser";
import ingredientRouter from "./routes/ingredient";
import foodRouter from "./routes/food";
import middleware from "./controllers/middleware";

dotenv.config();
const app = Express();

app.set("port", process.env.PORT || 8080);
app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));
app.use(Express.json());
app.use(cookie());

app.get("/alive", (req, res) => {
  res.status(200).json({ message: "Alive :)" });
});
app.use("/api/v1", userRouter);

app.use("/api/v1", middleware, ingredientRouter);
app.use("/api/v1", middleware, foodRouter);
export default app;
