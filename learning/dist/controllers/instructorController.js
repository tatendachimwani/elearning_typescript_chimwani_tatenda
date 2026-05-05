import { StorageService } from "../services/storageService";
export class InstructorController {
    init() {
        this.loadStats();
        this.loadCourses();
        this.loadStudents();
        this.loadPosts();
        this.loadTestimonials();
        this.bindEvents();
    }
    loadStats() {
        const courses = StorageService.get("courses");
        const posts = StorageService.get("posts");
        document.getElementById("instructor_course_count").innerText =
            `Courses: ${courses.length}`;
        document.getElementById("instructor_post_count").innerText =
            `Posts: ${posts.length}`;
    }
    loadCourses() {
        const courses = StorageService.get("courses");
        document.getElementById("instructor_courses_container").innerHTML =
            courses.map(c => `<div class="p-2 border rounded">${c.title}</div>`).join("");
    }
    loadStudents() {
        const users = StorageService.get("users");
        const students = users.filter(u => u.role === "student");
        document.getElementById("instructor_students_container").innerHTML =
            students.map(s => `<div class="p-2 border rounded">${s.name}</div>`).join("");
    }
    loadPosts() {
        const posts = StorageService.get("posts");
        document.getElementById("instructor_posts_container").innerHTML =
            posts.map(p => `<div class="p-2 border rounded">${p.content}</div>`).join("");
    }
    loadTestimonials() {
        const testimonials = StorageService.get("testimonials");
        document.getElementById("instructor_testimonials_container").innerHTML =
            testimonials.map(t => `<div class="p-2 border rounded">${t.message}</div>`).join("");
    }
    bindEvents() {
        const btn = document.getElementById("btn_create_post");
        btn?.addEventListener("click", () => {
            const text = document.getElementById("instructor_post_text").value;
            const posts = StorageService.get("posts");
            posts.push({
                id: Date.now().toString(),
                content: text,
                authorRole: "instructor",
                createdAt: new Date().toISOString()
            });
            StorageService.set("posts", posts);
            this.loadPosts();
        });
    }
}
//# sourceMappingURL=instructorController.js.map