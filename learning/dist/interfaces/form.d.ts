export interface StudentProfileForm {
    name: string;
    email: string;
    password: string;
    phone: string;
    gender: "male" | "female" | "other" | "";
    dateOfBirth: string;
    address: string;
}
export interface TestimonialForm {
    courseId?: string;
    rating: number;
    message: string;
}
export interface PostForm {
    content: string;
}
//# sourceMappingURL=form.d.ts.map