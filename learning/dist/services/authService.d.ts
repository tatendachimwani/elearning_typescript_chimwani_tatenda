import type { User } from "./userService";
export declare class AuthService {
    static login(email: string, password: string): User | null;
    static register(user: User): void;
    static getCurrentUser(): User | null;
    static setCurrentUser(user: User): void;
    static logout(): void;
}
//# sourceMappingURL=authService.d.ts.map