import { StorageService } from "./storageService";

export interface Testimonial {
  id: string;
  studentId?: string;
  courseId?: string;
  rating: number;
  message: string;
  createdAt?: string;
}

export class TestimonialService {
  private static KEY = "testimonials";

  static getAll(): Testimonial[] {
    return StorageService.get<Testimonial[]>(this.KEY);
  }

  static create(t: Testimonial): void {
    const list = this.getAll();
    list.push({
      ...t,
      createdAt: new Date().toISOString()
    });
    StorageService.set(this.KEY, list);
  }

  static delete(id: string): void {
    const list = this.getAll().filter(t => t.id !== id);
    StorageService.set(this.KEY, list);
  }
}