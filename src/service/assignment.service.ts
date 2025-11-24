import { pool } from "../config/database";
import { AssignmentSql } from "../sql/assignment.sql";
import { Assignment } from "../model/assignment.model";
import { validate } from "class-validator";
import { AppError } from "../error/app.error"; // your custom error handler

export class assignmentService {
  async getAll(): Promise<Assignment[]> {
    const result = await pool.query(AssignmentSql.getAll);
    return result.rows;
  }

  async insertAssignment(assignment: Assignment): Promise<Assignment> {
    const errors = await validate(assignment);

    if (errors.length > 0) {

      const errorMessages = errors.map(e => Object.values(e.constraints || {})).flat();
      throw new AppError("Validation failed", 400, {message:"validation failed"});
    }


    const result = await pool.query(AssignmentSql.insert, [
      assignment.faculty,
      assignment.semester,
      assignment.title,
      assignment.description,
      assignment.filepath,
      assignment.createdAt,
      assignment.role,
    ]);

    return result.rows[0];
  }

  async updateAssignment(
    assignment: Assignment,
    id: number
  ): Promise<Assignment> {
    const result = await pool.query(AssignmentSql.update, [
      assignment.faculty,
      assignment.semester,
      assignment.title,
      assignment.description,
      assignment.filepath,
      assignment.createdAt, 
      assignment.role,
      id, 
    ]);

    return result.rows[0];
  }

  async deleteAssignment(id: number): Promise<void> {
    await pool.query(AssignmentSql.delete, [id]);
  }

  async getAssignmentById(id: number): Promise<Assignment> {
    const result = await pool.query(AssignmentSql.getById, [id]);
    return result.rows[0];
  }
}
