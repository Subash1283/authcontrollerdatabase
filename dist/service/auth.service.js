"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const database_1 = require("../config/database");
const auth_sql_1 = require("../sql/auth.sql");
const app_error_1 = require("../error/app.error");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jwt_1 = require("../utils/jwt");
class AuthService {
    async findUserByEmail(email) {
        const result = await database_1.pool.query(auth_sql_1.AuthSql.findUserByEmail, [email]);
        return result.rows[0];
    }
    async insertQuery(UserAuth) {
        const user = await this.findUserByEmail(UserAuth.email);
        if (user)
            throw new app_error_1.AppError("Email already registered", 409, {
                email: "the email is already used",
            });
        const hashpassword = await bcryptjs_1.default.hash(UserAuth.password, 10);
        const result = await database_1.pool.query(auth_sql_1.AuthSql.insert, [
            UserAuth.name,
            UserAuth.email,
            hashpassword,
            UserAuth.role,
        ]);
        return result.rows[0];
    }
    async loginQuery(email, password) {
        const user = await this.findUserByEmail(email);
        if (!user) {
            throw new app_error_1.AppError("Email not found", 401, {
                message: "Email does not exist",
            });
        }
        const match = await bcryptjs_1.default.compare(password, user.password);
        if (!match) {
            throw new app_error_1.AppError("Incorrect password", 401, {
                message: "Password does not match",
            });
        }
        const token = (0, jwt_1.generateToken)({ id: user.id, email: user.email, role: user.role,
        });
        return token;
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map