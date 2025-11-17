"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const database_1 = require("../config/database");
const user_sql_1 = require("../sql/user.sql");
class userService {
    async getAll() {
        const result = await database_1.pool.query(user_sql_1.UserSql.getAll);
        return result.rows;
    }
    async insertUser(user) {
        const result = await database_1.pool.query(user_sql_1.UserSql.insert, [user.name, user.address, user.age, user.email]);
        return result.rows[0];
    }
    async deleteUser(id) {
        const result = await database_1.pool.query(user_sql_1.UserSql.delete, [id]);
    }
    async updateUser(user, id) {
        const result = await database_1.pool.query(user_sql_1.UserSql.update, [user.name, user.address, user.age, user.email, user.id]);
        return result.rows[0];
    }
    async getUserById(id) {
        const result = await database_1.pool.query(user_sql_1.UserSql.getById, [id]);
        return result.rows[0];
    }
}
exports.userService = userService;
//# sourceMappingURL=user.service.js.map