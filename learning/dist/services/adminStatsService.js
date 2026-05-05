import { UserService } from "./userService";
import { CourseService } from "./courseService";
import { PostService } from "./postService";
import { TestimonialService } from "./testimonialService";
export class AdminStatsService {
    static getStats() {
        const users = UserService.getAll();
        return {
            users: users.length,
            courses: CourseService.count(),
            students: UserService.getByRole("student").length,
            instructors: UserService.getByRole("instructor").length,
            posts: PostService.count(),
            testimonials: TestimonialService.getAll().length
        };
    }
}
//# sourceMappingURL=adminStatsService.js.map