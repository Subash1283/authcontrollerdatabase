import { LogbookService } from "../service/logbook.service";
import { LogBook } from "../model/logbook.model";
import { Request, Response, NextFunction } from "express";
import { validate } from "class-validator";
import { AppError } from "../error/app.error";

export class LogbookController {
  logbookService: LogbookService;

  constructor() {
    this.logbookService = new LogbookService();
  }

  async insertLogBook(request: Request, response: Response, next: NextFunction): Promise<void> {
    const logBook = new LogBook(
      request.body.id,
      request.body.unit_number,
      request.body.topic,
      request.body.teaching_learning_activities,
      request.body.teaching_materials,
      request.body.number_of_present_students,
      request.body.remarks,
      new Date()
    );

    const errors = await validate(logBook);

    if (errors.length > 0) {
      const validationErrors: Record<string, string> = {};
      for (const err of errors) {
        if (err.constraints) {
          const messages = Object.values(err.constraints);
          validationErrors[err.property] = messages[0] ?? "Validation error";
        }
      }
      return next(new AppError("Validation failed", 400, validationErrors));
    }

    const result = await this.logbookService.insertLogbook(logBook);
    response.status(201).json({
      message: "Log Book inserted successfully",
      data: result
    });
  }

  async getAllLogbooks(request: Request, response: Response): Promise<void> {
    const result = await this.logbookService.getAll();
    response.status(200).json({
      message: "Logbooks fetched successfully",
      data: result
    });
  }

  async updateLogbook(request: Request, response: Response): Promise<void> {
    const id = parseInt(request.params.id!);
    const result = await this.logbookService.updateLogbook(request.body, id);
    response.status(200).json({
      message: "Logbook updated successfully",
      data: result
    });
  }

  async deleteLogbook(request: Request, response: Response): Promise<void> {
    const id = parseInt(request.params.id!);
    await this.logbookService.deleteLogbook(id);
    response.status(200).json({ message: "Logbook deleted successfully" });
  }

  async getLogbookById(request: Request, response: Response): Promise<void> {
    const id = parseInt(request.params.id!);
    const result = await this.logbookService.getLogbookById(id);
    response.status(200).json({
      message: "Logbook fetched successfully",
      data: result
    });
  }
}
