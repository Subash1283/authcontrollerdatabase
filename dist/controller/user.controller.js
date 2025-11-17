"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_service_1 = require("../service/user.service");
class UserController {
    userService;
    constructor() {
        this.userService = new user_service_1.userService();
    }
    async insertUser(request, response) {
        const result = await this.userService.insertUser(request.body);
        response.status(201).json({ message: "User inserted",
            data: result
        });
    }
    async getUser(request, response) {
        const result = await this.userService.getAll();
        response.status(202).json({ message: "User fetched",
            data: result
        });
    }
    async deleteUser(request, response) {
        const result = await this.userService.deleteUser(parseInt(request.params.id));
        response.status(201).json({ message: "User deleted",
            data: result
        });
    }
    async updateUser(request, response) {
        const result = await this.userService.updateUser(request.body, parseInt(request.params.id));
        response.status(200).json({ message: "User updated",
            data: result
        });
    }
    async getByID(request, response) {
        const result = await this.userService.getUserById(parseInt(request.params.id));
        response.status(200).json({ message: "User inserted",
            data: result
        });
    }
}
exports.UserController = UserController;
//# sourceMappingURL=user.controller.js.map