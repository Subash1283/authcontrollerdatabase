import { assignmentService } from "../service/assignment.service";
import { Assignment } from "../model/assignment.model";
import { Request, Response } from "express";
export class AssignmentController {
  assignmentService: assignmentService;
  constructor() {
    this.assignmentService = new assignmentService();
  }
  async insertAssignment(request: Request, response: Response): Promise<void> {
    const result = await this.assignmentService.insertAssignment(request.body);
    response
      .status(201)
      .json({ message: "Assignment inserted Successfully", data: result });
  }
  async getAssignment(request: Request, response: Response): Promise<void> {
    const result = await this.assignmentService.getAll();
    response
      .status(200)
      .json({ message: "Assignment fetched Successfully", data: result });
  }
  async updateAssignment(request: Request, response: Response): Promise<void> {
    const result = await this.assignmentService.updateAssignment(
      request.body,
      parseInt(request.params.id!)
    );
    response
      .status(200)
      .json({ message: "Assignment updated Successfully", data: result });
  }
  async deleteAssignment(request: Request, response: Response): Promise<void> {
    const result = await this.assignmentService.deleteAssignment(
      parseInt(request.params.id!)
    );
    response
      .status(200)
      .json({ message: "Assignment deleted Successfully", data: result });
  }
  async getById(request: Request, response: Response): Promise<void> {
    const result = await this.assignmentService.getAssignmentById(
      parseInt(request.params.id!)
    );
    response
      .status(200)
      .json({ message: "Assignment fetched Successfully", data: result });
  }
}
