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
exports.LogBook = void 0;
const class_validator_1 = require("class-validator");
class LogBook {
    id;
    unit_number;
    topic;
    teaching_learning_activities;
    teaching_materials;
    number_of_present_students;
    remarks;
    createdAt;
    constructor(id, unit_number, topic, teaching_learning_activities, teaching_materials, number_of_present_students, remarks, createdAt) {
        this.id = id;
        this.unit_number = unit_number;
        this.topic = topic;
        this.teaching_learning_activities = teaching_learning_activities;
        this.teaching_materials = teaching_materials;
        this.number_of_present_students = number_of_present_students;
        this.remarks = remarks;
        this.createdAt = createdAt;
    }
}
exports.LogBook = LogBook;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], LogBook.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)({ message: "Unit must be positive" }),
    __metadata("design:type", Number)
], LogBook.prototype, "unit_number", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Topic must not be empty" }),
    (0, class_validator_1.IsString)({ message: "Topic must be string" }),
    (0, class_validator_1.MinLength)(3, { message: "Topic must be more than 3 characters" }),
    __metadata("design:type", String)
], LogBook.prototype, "topic", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Teaching activities must be string" }),
    __metadata("design:type", String)
], LogBook.prototype, "teaching_learning_activities", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LogBook.prototype, "teaching_materials", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)({ message: "Number must be positive" }),
    __metadata("design:type", Number)
], LogBook.prototype, "number_of_present_students", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LogBook.prototype, "remarks", void 0);
//# sourceMappingURL=logbook.model.js.map