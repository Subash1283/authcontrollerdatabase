import express, { Request, Response } from "express";
import { LogbookController } from "../controller/logbook.controller";

const router = express.Router();
const logbookController = new LogbookController();

router.post("/", (req: Request, res: Response,next) => {
  logbookController.insertLogBook(req, res,next);
});

router.get("/", (req: Request, res: Response) => {
  logbookController.getAllLogbooks(req, res);
});

router.patch("/:id", (req: Request, res: Response) => {
  logbookController.updateLogbook(req, res);
});

router.delete("/:id", (req: Request, res: Response) => {
  logbookController.deleteLogbook(req, res);
});

router.get("/:id", (req: Request, res: Response) => {
  logbookController.getLogbookById(req, res);
});

export default router;
