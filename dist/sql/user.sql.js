"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSql = void 0;
exports.UserSql = {
    getAll: "Select * from user_table order by id DESC",
    insert: "Insert into user_table (name,address,age,email) values ($1,$2,$3,$4) returning *",
    update: "update user_table set name=$1,address=$2,age=$3,email=$4 where id =$5",
    delete: "delete from user_table where id=$1",
    getById: "select * from user_table where id=$1"
};
//# sourceMappingURL=user.sql.js.map