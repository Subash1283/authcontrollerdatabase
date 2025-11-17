"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignmentService = void 0;
const database_1 = require("../config/database");
const assignment_sql_1 = require("../sql/assignment.sql");
class assignmentService {
    async getAll() {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.getAll);
        return result.rows;
    }
    async insertAssignment(assignment) {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.insert, [assignment.faculty, assignment.semester, assignment.title, assignment.description, assignment.filepath, assignment.createdAt]);
        return result.rows[0];
    }
    async updateAssignment(assignment, id) {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.update, [assignment.faculty, assignment.semester, assignment.title, assignment.description, assignment.filepath, assignment.createdAt, id]);
        return result.rows[0];
    }
    async deleteAssignment(id) {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.delete, [id]);
    }
    async getAssignmentById(id) {
        const result = await database_1.pool.query(assignment_sql_1.AssignmentSql.getById, [id]);
        return result.rows[0];
    }
}
exports.assignmentService = assignmentService;
//# sourceMappingURL=assignment.service.js.map