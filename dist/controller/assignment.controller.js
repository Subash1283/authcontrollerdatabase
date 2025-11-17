"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentController = void 0;
const assignment_service_1 = require("../service/assignment.service");
class AssignmentController {
    assignmentService;
    constructor() {
        this.assignmentService = new assignment_service_1.assignmentService();
    }
    async insertAssignment(request, response) {
        const result = await this.assignmentService.insertAssignment(request.body);
        response
            .status(201)
            .json({ message: "Assignment inserted Successfully", data: result });
    }
    async getAssignment(request, response) {
        const result = await this.assignmentService.getAll();
        response
            .status(200)
            .json({ message: "Assignment fetched Successfully", data: result });
    }
    async updateAssignment(request, response) {
        const result = await this.assignmentService.updateAssignment(request.body, parseInt(request.params.id));
        response
            .status(200)
            .json({ message: "Assignment updated Successfully", data: result });
    }
    async deleteAssignment(request, response) {
        const result = await this.assignmentService.deleteAssignment(parseInt(request.params.id));
        response
            .status(200)
            .json({ message: "Assignment deleted Successfully", data: result });
    }
    async getById(request, response) {
        const result = await this.assignmentService.getAssignmentById(parseInt(request.params.id));
        response
            .status(200)
            .json({ message: "Assignment fetched Successfully", data: result });
    }
}
exports.AssignmentController = AssignmentController;
//# sourceMappingURL=assignment.controller.js.map