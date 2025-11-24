import  express,{Request, Response } from "express";
import { AssignmentController } from "../controller/assignment.controller";
const router = express.Router();
const assignmentController = new AssignmentController();


router.post("/", (req: Request, res: Response) => {
  assignmentController.insertAssignment(req, res);
});

router.get("/",(req:Request, res:Response)=>{
    assignmentController.getAssignment(req,res);

});
router.patch("/:id", (req: Request, res: Response) => {
    assignmentController.updateAssignment(req, res);
});

router.delete("/:id",(req:Request,res:Response)=>{
    assignmentController.deleteAssignment(req,res);
});
router.get("/:id",(req:Request,res:Response)=>{
    assignmentController.getById(req,res);
});

export default router;
