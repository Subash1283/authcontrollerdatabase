import { User } from "../model/user.model";
export declare class userService {
    getAll(): Promise<User[]>;
    insertUser(user: Omit<User, "id">): Promise<User>;
    deleteUser(id: number): Promise<void>;
    updateUser(user: User, id: number): Promise<User>;
    getUserById(id: number): Promise<User>;
}
//# sourceMappingURL=user.service.d.ts.map