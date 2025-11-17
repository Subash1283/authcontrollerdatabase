import { LogbookService } from "../service/logbook.service";
import { Request, Response, NextFunction } from "express";
export declare class LogbookController {
    logbookService: LogbookService;
    constructor();
    insertLogBook(request: Request, response: Response, next: NextFunction): Promise<void>;
    getAllLogbooks(request: Request, response: Response): Promise<void>;
    updateLogbook(request: Request, response: Response): Promise<void>;
    deleteLogbook(request: Request, response: Response): Promise<void>;
    getLogbookById(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=logbook.controller.d.ts.map