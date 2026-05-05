import { StorageService } from "../services/storageService";

export type User = {
  id: string;
  name: string;
  role: "student" | "instructor" | "admin";
};

export class UserService {
  private static KEY = "users";

  static getAll(): User[] {
    return StorageService.get<User[]>(this.KEY);
  }

  static getStudents(): User[] {
    return this.getAll().filter(u => u.role === "student");
  }

  static getInstructors(): User[] {
    return this.getAll().filter(u => u.role === "instructor");
  }
}