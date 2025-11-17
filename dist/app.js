"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_router_1 = __importDefault(require("./router/user.router"));
const assignment_router_1 = __importDefault(require("./router/assignment.router"));
const logbook_router_1 = __importDefault(require("./router/logbook.router"));
const auth_router_1 = __importDefault(require("./router/auth.router"));
const errorhandler_1 = require("./middleware/errorhandler");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/user", user_router_1.default);
app.use("/assignment", assignment_router_1.default);
app.use("/logbook", logbook_router_1.default);
app.use("/auth", auth_router_1.default);
app.use(errorhandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map