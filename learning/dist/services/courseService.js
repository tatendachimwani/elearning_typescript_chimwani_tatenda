import { StorageService } from "./storageService";
export class CourseService {
    static getAll() {
        return StorageService.get(this.KEY);
    }
    static create(course) {
        const courses = this.getAll();
        courses.push(course);
        StorageService.set(this.KEY, courses);
    }
    static update(id, updated) {
        const courses = this.getAll().map(c => c.id === id ? { ...c, ...updated } : c);
        StorageService.set(this.KEY, courses);
    }
    static delete(id) {
        const courses = this.getAll().filter(c => c.id !== id);
        StorageService.set(this.KEY, courses);
    }
    static count() {
        return this.getAll().length;
    }
}
CourseService.KEY = "courses";
//# sourceMappingURL=courseService.js.map