import express, { Request, Response, NextFunction } from "express";
import { AuthController } from "../controller/auth.controller";

const router = express.Router();
const authController = new AuthController();

router.post("/", (req: Request, res: Response, next: NextFunction) => {
  authController.insertUser(req, res, next);
});

export default router;
