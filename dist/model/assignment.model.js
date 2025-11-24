"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Assignment = void 0;
const class_validator_1 = require("class-validator");
class Assignment {
    id;
    faculty;
    semester;
    title;
    description;
    filepath;
    createdAt;
    role;
    constructor(id, faculty, semester, title, description, filepath, createdAt, role) {
        this.id = id;
        this.faculty = faculty;
        this.semester = semester;
        this.title = title;
        this.description = description;
        this.filepath = filepath;
        this.createdAt = createdAt;
        this.role = role;
    }
}
exports.Assignment = Assignment;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], Assignment.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Faculty is required" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "faculty", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Semester is required" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "semester", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Title is required" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Description is required" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Filepath is required" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "filepath", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDate)({ message: "createdAt must be a valid Date" }),
    __metadata("design:type", Date)
], Assignment.prototype, "createdAt", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Role is required" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Assignment.prototype, "role", void 0);
//# sourceMappingURL=assignment.model.js.map