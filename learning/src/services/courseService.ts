import { StorageService } from "./storageService";

export interface Course {
  id: string;
  title: string;
  description?: string;
  duration?: string;
  fee?: number;
  rating?: number;
  instructor?: string;
}

export class CourseService {
  private static KEY = "courses";

  static getAll(): Course[] {
    return StorageService.get<Course>(this.KEY);
  }

  static create(course: Course): void {
    const courses = this.getAll();
    courses.push(course);
    StorageService.set(this.KEY, courses);
  }

  static update(id: string, updated: Partial<Course>): void {
    const courses = this.getAll().map(c =>
      c.id === id ? { ...c, ...updated } : c
    );
    StorageService.set(this.KEY, courses);
  }

  static delete(id: string): void {
    const courses = this.getAll().filter(c => c.id !== id);
    StorageService.set(this.KEY, courses);
  }

  static count(): number {
    return this.getAll().length;
  }
}