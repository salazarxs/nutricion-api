import { NextFunction, Request, Response } from "express";
import encryptionService from "../services/encryption";
import userService from "../services/user";

const middleware = async (req: Request, res: Response, next: NextFunction) => {
  console.log("middleware");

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
};
export default middleware;
