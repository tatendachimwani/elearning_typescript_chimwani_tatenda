import { StorageService } from "./storageService";
export class PostService {
    static getAll() {
        return StorageService.get(this.KEY);
    }
    static create(post) {
        const posts = this.getAll();
        posts.push(post);
        StorageService.set(this.KEY, posts);
    }
    static delete(id) {
        const posts = this.getAll().filter(p => p.id !== id);
        StorageService.set(this.KEY, posts);
    }
    static count() {
        return this.getAll().length;
    }
}
PostService.KEY = "posts";
//# sourceMappingURL=postService.js.map