import { UserAuth } from "../model/auth.model";
export declare class AuthService {
    findUserByEmail(email: string): Promise<UserAuth>;
    insertQuery(UserAuth: Omit<UserAuth, "id">): Promise<UserAuth>;
    loginQuery(email: string, password: string): Promise<string>;
}
//# sourceMappingURL=auth.service.d.ts.map