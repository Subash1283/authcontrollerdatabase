"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogbookController = void 0;
const logbook_service_1 = require("../service/logbook.service");
const logbook_model_1 = require("../model/logbook.model");
const class_validator_1 = require("class-validator");
const app_error_1 = require("../error/app.error");
class LogbookController {
    logbookService;
    constructor() {
        this.logbookService = new logbook_service_1.LogbookService();
    }
    async insertLogBook(request, response, next) {
        const logBook = new logbook_model_1.LogBook(request.body.id, request.body.unit_number, request.body.topic, request.body.teaching_learning_activities, request.body.teaching_materials, request.body.number_of_present_students, request.body.remarks, new Date());
        const errors = await (0, class_validator_1.validate)(logBook);
        if (errors.length > 0) {
            const validationErrors = {};
            for (const err of errors) {
                if (err.constraints) {
                    const messages = Object.values(err.constraints);
                    validationErrors[err.property] = messages[0] ?? "Validation error";
                }
            }
            return next(new app_error_1.AppError("Validation failed", 400, validationErrors));
        }
        const result = await this.logbookService.insertLogbook(logBook);
        response.status(201).json({
            message: "Log Book inserted successfully",
            data: result
        });
    }
    async getAllLogbooks(request, response) {
        const result = await this.logbookService.getAll();
        response.status(200).json({
            message: "Logbooks fetched successfully",
            data: result
        });
    }
    async updateLogbook(request, response) {
        const id = parseInt(request.params.id);
        const result = await this.logbookService.updateLogbook(request.body, id);
        response.status(200).json({
            message: "Logbook updated successfully",
            data: result
        });
    }
    async deleteLogbook(request, response) {
        const id = parseInt(request.params.id);
        await this.logbookService.deleteLogbook(id);
        response.status(200).json({ message: "Logbook deleted successfully" });
    }
    async getLogbookById(request, response) {
        const id = parseInt(request.params.id);
        const result = await this.logbookService.getLogbookById(id);
        response.status(200).json({
            message: "Logbook fetched successfully",
            data: result
        });
    }
}
exports.LogbookController = LogbookController;
//# sourceMappingURL=logbook.controller.js.map