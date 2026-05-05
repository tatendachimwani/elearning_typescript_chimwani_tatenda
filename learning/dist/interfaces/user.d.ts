export type Role = "admin" | "instructor" | "student";
export interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    phone?: string;
    role: Role;
    createdAt?: string;
}
//# sourceMappingURL=user.d.ts.map