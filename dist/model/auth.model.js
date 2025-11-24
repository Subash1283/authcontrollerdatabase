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
exports.UserAuth = void 0;
const class_validator_1 = require("class-validator");
const class_validator_2 = require("class-validator");
class UserAuth {
    id;
    name;
    email;
    password;
    role;
    constructor(id, name, email, password, role) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}
exports.UserAuth = UserAuth;
__decorate([
    (0, class_validator_2.IsPositive)({ message: "Number must be in positive" }),
    __metadata("design:type", Number)
], UserAuth.prototype, "id", void 0);
__decorate([
    (0, class_validator_2.IsString)({ message: "Name must be in string Format" }),
    __metadata("design:type", String)
], UserAuth.prototype, "name", void 0);
__decorate([
    (0, class_validator_2.IsEmail)({}, { message: "Email must be in valid formal like @gmail.com" }),
    (0, class_validator_2.IsNotEmpty)({ message: "Email must not be empty" }),
    __metadata("design:type", String)
], UserAuth.prototype, "email", void 0);
__decorate([
    (0, class_validator_2.IsNotEmpty)({ message: "password must not be empty" }),
    (0, class_validator_1.MinLength)(8, { message: "Password must be at least 8 characters long" }),
    __metadata("design:type", String)
], UserAuth.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(["admin", "student", "teacher", { message: "Role must be teacher,student or admin" }]),
    __metadata("design:type", String)
], UserAuth.prototype, "role", void 0);
//# sourceMappingURL=auth.model.js.map