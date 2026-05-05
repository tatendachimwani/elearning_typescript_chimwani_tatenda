export interface Testimonial {
    id: string;
    studentId?: string;
    courseId?: string;
    rating: number;
    message: string;
    createdAt?: string;
}
export declare class TestimonialService {
    private static KEY;
    static getAll(): Testimonial[];
    static create(t: Testimonial): void;
    static delete(id: string): void;
}
//# sourceMappingURL=testimonialService.d.ts.map