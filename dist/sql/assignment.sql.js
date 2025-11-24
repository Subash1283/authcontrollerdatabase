"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentSql = void 0;
exports.AssignmentSql = {
    getAll: "SELECT * FROM assignment_table ORDER BY id DESC",
    insert: "INSERT INTO assignment_table  (faculty, semester, title, description, filepath, createdat, role)  VALUES ($1, $2, $3, $4, $5, $6, $7)     RETURNING * ",
    update: "UPDATE assignment_table   SET faculty=$1, semester=$2, title=$3, description=$4, filepath=$5, createdat=$6, role=$7   WHERE id=$8",
    delete: "DELETE FROM assignment_table WHERE id=$1",
    getById: "SELECT * FROM assignment_table WHERE id=$1",
};
//# sourceMappingURL=assignment.sql.js.map