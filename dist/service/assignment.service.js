"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignmentService = void 0;
const database_1 = require("../config/database");
const assignment_sql_1 = require("../sql/assignment.sql");
const class_validator_1 = require("class-validator");
const app_error_1 = require("../error/app.error"); // your custom error handler
class assignmentService {
    async getAll() {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.getAll);
        return result.rows;
    }
    async insertAssignment(assignment) {
        const errors = await (0, class_validator_1.validate)(assignment);
        if (errors.length > 0) {
            const errorMessages = errors.map(e => Object.values(e.constraints || {})).flat();
            throw new app_error_1.AppError("Validation failed", 400, { message: "validation failed" });
        }
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.insert, [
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
    async updateAssignment(assignment, id) {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.update, [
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
    async deleteAssignment(id) {
        await database_1.pool.query(assignment_sql_1.AssignmentSql.delete, [id]);
    }
    async getAssignmentById(id) {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.getById, [id]);
        return result.rows[0];
    }
}
exports.assignmentService = assignmentService;
//# sourceMappingURL=assignment.service.js.map