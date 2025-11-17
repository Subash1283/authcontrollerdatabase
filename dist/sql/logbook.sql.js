"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logSql = void 0;
exports.logSql = {
    getAll: "Select * from log_table order by id DESC",
    insert: "Insert into log_table (unit_number,topic,teaching_learning_activities,teaching_materials,number_of_present_students,remarks,createdAt) values ($1,$2,$3,$4,$5,$6,$7) returning *",
    update: "update log_table set unit_number=$1,topic=$2,teaching_learning_activities=$3,teaching_materials=$4,number_of_present_students=$5,remarks=$6,createdAt=$7 where id =$8",
    delete: "delete from log_table where id=$1",
    getById: "select * from log_table where id=$1"
};
//# sourceMappingURL=logbook.sql.js.map