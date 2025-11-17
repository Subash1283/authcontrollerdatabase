"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentSql = void 0;
exports.AssignmentSql = {
    getAll: "Select * from assignment_table order by id DESC",
    insert: "Insert into assignment_table (faculty,semester,title,description,filepath,createdAt) values ($1,$2,$3,$4,$5,$6) returning *",
    update: "update assignment_table set faculty=$1,semester=$2,title=$3,description=$4,filepath=$5,createdAt=$6 where id =$7",
    delete: "delete from assignment_table where id=$1",
    getById: "select * from assignment_table where id=$1"
};
//# sourceMappingURL=assignment.sql.js.map