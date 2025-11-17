import { assignmentService } from "../service/assignment.service";
import { Request, Response } from "express";
export declare class AssignmentController {
    assignmentService: assignmentService;
    constructor();
    insertAssignment(request: Request, response: Response): Promise<void>;
    getAssignment(request: Request, response: Response): Promise<void>;
    updateAssignment(request: Request, response: Response): Promise<void>;
    deleteAssignment(request: Request, response: Response): Promise<void>;
    getById(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=assignment.controller.d.ts.map