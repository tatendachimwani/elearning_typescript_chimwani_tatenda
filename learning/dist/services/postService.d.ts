export interface Post {
    id: string;
    content: string;
    authorRole: "admin" | "instructor";
    createdAt: string;
}
export declare class PostService {
    private static KEY;
    static getAll(): Post[];
    static create(post: Post): void;
    static delete(id: string): void;
    static count(): number;
}
//# sourceMappingURL=postService.d.ts.map