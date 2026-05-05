import { UserService } from "./userService";
export class AuthService {
    static login(email, password) {
        const users = UserService.getAll();
        return users.find(u => u.email === email && u.password === password) || null;
    }
    static register(user) {
        UserService.create(user);
    }
    static getCurrentUser() {
        return JSON.parse(localStorage.getItem("currentUser") || "null");
    }
    static setCurrentUser(user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
    }
    static logout() {
        localStorage.removeItem("currentUser");
    }
}
//# sourceMappingURL=authService.js.map