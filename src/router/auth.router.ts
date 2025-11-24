import express, { Request, Response, NextFunction } from "express";
import { AuthController } from "../controller/auth.controller";

const router = express.Router();
const authController = new AuthController();

router.post("/register", (req: Request, res: Response, next: NextFunction) => {
  authController.insertUser(req, res, next);
});


router.post("/login", (req: Request, res: Response, next: NextFunction) => {
  authController.login(req, res, next);
});
export default router;
