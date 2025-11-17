import { LogBook } from "../model/logbook.model";
export declare class LogbookService {
    getAll(): Promise<LogBook[]>;
    insertLogbook(logbook: LogBook): Promise<LogBook>;
    updateLogbook(logbook: LogBook, id: number): Promise<LogBook>;
    deleteLogbook(id: number): Promise<void>;
    getLogbookById(id: number): Promise<LogBook>;
}
//# sourceMappingURL=logbook.service.d.ts.map