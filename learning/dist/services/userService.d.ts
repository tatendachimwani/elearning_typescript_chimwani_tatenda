export type User = {
    id: string;
    name: string;
    role: "student" | "instructor" | "admin";
};
export declare class UserService {
    private static KEY;
    static getAll(): User[];
    static getStudents(): User[];
    static getInstructors(): User[];
}
//# sourceMappingURL=userService.d.ts.map