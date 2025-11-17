"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogbookService = void 0;
const database_1 = require("../config/database");
const logbook_sql_1 = require("../sql/logbook.sql");
class LogbookService {
    async getAll() {
        const result = await database_1.pool.query(logbook_sql_1.logSql.getAll);
        return result.rows;
    }
    async insertLogbook(logbook) {
        const result = await database_1.pool.query(logbook_sql_1.logSql.insert, [
            logbook.unit_number,
            logbook.topic,
            logbook.teaching_learning_activities,
            logbook.teaching_materials,
            logbook.number_of_present_students,
            logbook.remarks,
            logbook.createdAt
        ]);
        return result.rows[0];
    }
    async updateLogbook(logbook, id) {
        const result = await database_1.pool.query(logbook_sql_1.logSql.update, [
            logbook.unit_number,
            logbook.topic,
            logbook.teaching_learning_activities,
            logbook.teaching_materials,
            logbook.number_of_present_students,
            logbook.remarks,
            logbook.createdAt,
            id
        ]);
        return result.rows[0];
    }
    async deleteLogbook(id) {
        await database_1.pool.query(logbook_sql_1.logSql.delete, [id]);
    }
    async getLogbookById(id) {
        const result = await database_1.pool.query(logbook_sql_1.logSql.getById, [id]);
        return result.rows[0];
    }
}
exports.LogbookService = LogbookService;
//# sourceMappingURL=logbook.service.js.map