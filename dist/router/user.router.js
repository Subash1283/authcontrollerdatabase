"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../controller/user.controller");
const router = express_1.default.Router();
const userController = new user_controller_1.UserController();
router.post("/", (req, res) => {
    userController.insertUser(req, res);
});
router.get("/", (req, res) => {
    userController.getUser(req, res);
});
router.get("/:id", (req, res) => {
    userController.getByID(req, res);
});
router.patch("/", (req, res) => userController.updateUser(req, res));
router.delete("/:id", (req, res) => {
    userController.deleteUser(req, res);
});
exports.default = router;
//# sourceMappingURL=user.router.js.map