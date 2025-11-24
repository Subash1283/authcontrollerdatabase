"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthSql = void 0;
exports.AuthSql = {
    getAll: "SELECT * FROM auth ORDER BY id DESC",
    insert: "INSERT INTO auth (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *",
    update: "UPDATE auth SET name=$1, email=$2, password=$3, role=$4 WHERE id=$5",
    delete: "DELETE FROM auth WHERE id=$1",
    getById: "SELECT * FROM auth WHERE id=$1",
    findUserByEmail: "SELECT * FROM auth WHERE email=$1",
    checkUser: "SELECT * FROM auth where email = $1 && password =$2"
};
//# sourceMappingURL=auth.sql.js.map