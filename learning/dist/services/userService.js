import { StorageService } from "../services/storageService";
export class UserService {
    static getAll() {
        return StorageService.get(this.KEY);
    }
    static getStudents() {
        return this.getAll().filter(u => u.role === "student");
    }
    static getInstructors() {
        return this.getAll().filter(u => u.role === "instructor");
    }
}
UserService.KEY = "users";
//# sourceMappingURL=userService.js.map