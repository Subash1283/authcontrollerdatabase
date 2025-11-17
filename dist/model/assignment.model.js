"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Assignment = void 0;
class Assignment {
    id;
    faculty;
    semester;
    title;
    description;
    filepath;
    createdAt;
    constructor(id, faculty, semester, title, description, filepath, createdAt) {
        this.id = id;
        this.faculty = faculty;
        this.semester = semester;
        this.title = title;
        this.description = description;
        this.filepath = filepath;
        this.createdAt = createdAt;
    }
}
exports.Assignment = Assignment;
//# sourceMappingURL=assignment.model.js.map