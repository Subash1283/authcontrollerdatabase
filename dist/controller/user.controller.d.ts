import { userService } from "../service/user.service";
import { Request, Response } from "express";
export declare class UserController {
    userService: userService;
    constructor();
    insertUser(request: Request, response: Response): Promise<void>;
    getUser(request: Request, response: Response): Promise<void>;
    deleteUser(request: Request, response: Response): Promise<void>;
    updateUser(request: Request, response: Response): Promise<void>;
    getByID(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=user.controller.d.ts.map