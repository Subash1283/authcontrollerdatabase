import express, { Request, Response } from "express";
import { UserController } from "../controller/user.controller";

const router = express.Router();
const userController = new UserController();

router.post("/", (req: Request, res: Response) => {
  userController.insertUser(req, res);
});

router.get("/", (req: Request, res: Response) => {
  userController.getUser(req, res);
});

router.get("/:id", (req: Request, res: Response) => {
  userController.getByID(req, res);
});

router.patch("/", (req, res) => userController.updateUser(req, res));


router.delete("/:id", (req: Request, res: Response) => {
  userController.deleteUser(req, res);
});

export default router;
