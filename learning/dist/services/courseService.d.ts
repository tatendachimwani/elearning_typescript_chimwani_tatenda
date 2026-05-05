export interface Course {
    id: string;
    title: string;
    description?: string;
    duration?: string;
    fee?: number;
    rating?: number;
    instructor?: string;
}
export declare class CourseService {
    private static KEY;
    static getAll(): Course[];
    static create(course: Course): void;
    static update(id: string, updated: Partial<Course>): void;
    static delete(id: string): void;
    static count(): number;
}
//# sourceMappingURL=courseService.d.ts.map