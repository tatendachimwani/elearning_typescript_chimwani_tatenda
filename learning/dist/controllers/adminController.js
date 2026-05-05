import { StorageService } from "../services/storageService";
export class AdminController {
    init() {
        this.loadStats();
        this.loadCourses();
        this.loadStudents();
        this.loadInstructors();
        this.loadUsers();
        this.loadPosts();
        this.loadTestimonials();
        this.bindEvents();
    }
    // ======================
    // STATS
    // ======================
    loadStats() {
        const users = StorageService.get("users");
        const courses = StorageService.get("courses");
        const students = users.filter(user => user.role === "student");
        const instructors = users.filter(user => user.role === "instructor");
        document.getElementById("admin_users_count").innerText =
            `Users: ${users.length}`;
        document.getElementById("admin_courses_count").innerText =
            `Courses: ${courses.length}`;
        document.getElementById("admin_students_count").innerText =
            `Students: ${students.length}`;
        document.getElementById("admin_instructors_count").innerText =
            `Instructors: ${instructors.length}`;
    }
    // ======================
    // LOADERS
    // ======================
    loadCourses() {
        const courses = StorageService.get("courses");
        const container = document.getElementById("admin_courses_container");
        container.innerHTML = courses.map(courses => `<div class="p-2 border rounded">${courses.title}</div>`).join("");
    }
    loadStudents() {
        const users = StorageService.get("users");
        const students = users.filter(user => user.role === "student");
        const container = document.getElementById("admin_students_container");
        container.innerHTML = students.map(s => `<div class="p-2 border rounded">${s.name}</div>`).join("");
    }
    loadInstructors() {
        const users = StorageService.get("users");
        const instructors = users.filter(u => u.role === "instructor");
        const container = document.getElementById("admin_instructors_container");
        container.innerHTML = instructors.map(i => `<div class="p-2 border rounded">${i.name}</div>`).join("");
    }
    loadUsers() {
        const users = StorageService.get("users");
        const container = document.getElementById("admin_users_container");
        container.innerHTML = users.map(u => `
      <div class="p-2 border rounded flex justify-between">
        <span>${u.name} (${u.role})</span>
      </div>
    `).join("");
    }
    loadPosts() {
        const posts = StorageService.get("posts");
        const container = document.getElementById("admin_posts_container");
        container.innerHTML = posts.map(p => `
      <div class="p-2 border rounded">${p.content}</div>
    `).join("");
    }
    loadTestimonials() {
        const testimonials = StorageService.get("testimonials");
        const container = document.getElementById("admin_testimonials_container");
        container.innerHTML = testimonials.map(t => `
      <div class="p-2 border rounded">
        ⭐ ${t.rating} - ${t.message}
      </div>
    `).join("");
    }
    // ======================
    // EVENTS
    // ======================
    bindEvents() {
        const btn = document.getElementById("btn_admin_create_post");
        btn?.addEventListener("click", () => {
            const text = document.getElementById("admin_post_text").value;
            if (!text)
                return;
            const posts = StorageService.get("posts");
            posts.push({
                id: Date.now().toString(),
                content: text,
                authorRole: "admin",
                createdAt: new Date().toISOString()
            });
            StorageService.set("posts", posts);
            document.getElementById("admin_post_text").value = "";
            this.loadPosts();
        });
    }
}
//# sourceMappingURL=adminController.js.map