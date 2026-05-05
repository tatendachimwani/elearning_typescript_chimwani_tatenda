import type { User } from "./userService";
import { UserService } from "./userService";

export class AuthService {

  static login(email: string, password: string): User | null {
    const users = UserService.getAll();

    return users.find(
      u => u.email === email && u.password === password
    ) || null;
  }

  static register(user: User): void {
    UserService.create(user);
  }

  static getCurrentUser(): User | null {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  }

  static setCurrentUser(user: User): void {
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  static logout(): void {
    localStorage.removeItem("currentUser");
  }
}