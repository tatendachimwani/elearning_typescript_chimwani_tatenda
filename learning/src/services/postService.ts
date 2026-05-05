import { StorageService } from "./storageService";

export interface Post {
  id: string;
  content: string;
  authorRole: "admin" | "instructor";
  createdAt: string;
}

export class PostService {
  private static KEY = "posts";

  static getAll(): Post[] {
    return StorageService.get<Post>(this.KEY);
  }

  static create(post: Post): void {
    const posts = this.getAll();
    posts.push(post);
    StorageService.set(this.KEY, posts);
  }

  static delete(id: string): void {
    const posts = this.getAll().filter(p => p.id !== id);
    StorageService.set(this.KEY, posts);
  }

  static count(): number {
    return this.getAll().length;
  }
}