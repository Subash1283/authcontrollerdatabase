"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const logbook_controller_1 = require("../controller/logbook.controller");
const router = express_1.default.Router();
const logbookController = new logbook_controller_1.LogbookController();
router.post("/", (req, res, next) => {
    logbookController.insertLogBook(req, res, next);
});
router.get("/", (req, res) => {
    logbookController.getAllLogbooks(req, res);
});
router.patch("/:id", (req, res) => {
    logbookController.updateLogbook(req, res);
});
router.delete("/:id", (req, res) => {
    logbookController.deleteLogbook(req, res);
});
router.get("/:id", (req, res) => {
    logbookController.getLogbookById(req, res);
});
exports.default = router;
//# sourceMappingURL=logbook.router.js.map