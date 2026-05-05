import { StorageService } from "./storageService";
export class TestimonialService {
    static getAll() {
        return StorageService.get(this.KEY);
    }
    static create(t) {
        const list = this.getAll();
        list.push({
            ...t,
            createdAt: new Date().toISOString()
        });
        StorageService.set(this.KEY, list);
    }
    static delete(id) {
        const list = this.getAll().filter(t => t.id !== id);
        StorageService.set(this.KEY, list);
    }
}
TestimonialService.KEY = "testimonials";
//# sourceMappingURL=testimonialService.js.map