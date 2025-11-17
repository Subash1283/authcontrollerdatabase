import { UserAuth } from "../model/auth.model";
export declare class AuthService {
    findUserByEmail(email: string): Promise<UserAuth>;
    insertQuery(UserAuth: Omit<UserAuth, "id">): Promise<UserAuth>;
}
//# sourceMappingURL=auth.service.d.ts.map