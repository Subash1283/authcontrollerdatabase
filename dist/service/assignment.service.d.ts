import { Assignment } from "../model/assignment.model";
export declare class assignmentService {
    getAll(): Promise<Assignment[]>;
    insertAssignment(assignment: Assignment): Promise<Assignment>;
    updateAssignment(assignment: Assignment, id: number): Promise<Assignment>;
    deleteAssignment(id: number): Promise<void>;
    getAssignmentById(id: number): Promise<Assignment>;
}
//# sourceMappingURL=assignment.service.d.ts.map