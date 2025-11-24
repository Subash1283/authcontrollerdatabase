"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const assignment_controller_1 = require("../controller/assignment.controller");
const router = express_1.default.Router();
const assignmentController = new assignment_controller_1.AssignmentController();
router.post("/", (req, res) => {
    assignmentController.insertAssignment(req, res);
});
router.get("/", (req, res) => {
    assignmentController.getAssignment(req, res);
});
router.patch("/:id", (req, res) => {
    assignmentController.updateAssignment(req, res);
});
router.delete("/:id", (req, res) => {
    assignmentController.deleteAssignment(req, res);
});
router.get("/:id", (req, res) => {
    assignmentController.getById(req, res);
});
exports.default = router;
//# sourceMappingURL=assignment.router.js.map