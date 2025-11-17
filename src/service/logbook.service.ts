import { pool } from "../config/database";
import { logSql } from "../sql/logbook.sql";
import { LogBook } from "../model/logbook.model";

export class LogbookService {

  async getAll(): Promise<LogBook[]> {
    const result = await pool.query(logSql.getAll);
    return result.rows as LogBook[];
  }

  async insertLogbook(logbook: LogBook): Promise<LogBook> {
    const result = await pool.query(logSql.insert, [
      logbook.unit_number,
      logbook.topic,
      logbook.teaching_learning_activities,
      logbook.teaching_materials,
      logbook.number_of_present_students,
      logbook.remarks,
      logbook.createdAt
    ]);

    return result.rows[0] as LogBook;
  }

  async updateLogbook(logbook: LogBook, id: number): Promise<LogBook> {
    const result = await pool.query(logSql.update, [
      logbook.unit_number,
      logbook.topic,
      logbook.teaching_learning_activities,
      logbook.teaching_materials,
      logbook.number_of_present_students,
      logbook.remarks,
      logbook.createdAt,
      id
    ]);

    return result.rows[0] as LogBook;
  }

  async deleteLogbook(id: number): Promise<void> {
    await pool.query(logSql.delete, [id]);
  }

  async getLogbookById(id: number): Promise<LogBook> {
    const result = await pool.query(logSql.getById, [id]);
    return result.rows[0] as LogBook;
  }
}
