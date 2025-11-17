import { pool } from "../config/database";
import { AssignmentSql } from "../sql/assignment.sql";
import { Assignment } from "../model/assignment.model";
export class assignmentService{
    async getAll():Promise<Assignment[]>{
        const result = await pool.query(AssignmentSql.getAll);
        return result.rows;
    }
    async insertAssignment(assignment:Assignment):Promise<Assignment>{
        const result = await pool.query(AssignmentSql.insert,[assignment.faculty,assignment.semester,assignment.title,assignment.description,assignment.filepath,assignment.createdAt]);
        return result.rows[0];
    }
    async updateAssignment(assignment:Assignment,id:number):Promise<Assignment>{
        const result = await pool.query(AssignmentSql.update,[assignment.faculty,assignment.semester,assignment.title,assignment.description,assignment.filepath,assignment.createdAt,id]);
        return result.rows[0];
    }
    async deleteAssignment(id:number):Promise<void>{
        const result = await pool.query(AssignmentSql.delete,[id]);
    }
    async getAssignmentById(id:number):Promise<Assignment>{
        const result = await pool.query(AssignmentSql.getById,[id])
        return result.rows[0];
    }
}
