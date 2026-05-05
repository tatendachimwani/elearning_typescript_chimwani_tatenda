import { StorageService } from "../services/storageService";
export class StudentController {
    init() {
        this.loadCourses();
        this.bindProfileSave();
        this.bindTestimonial();
    }
    loadCourses() {
        const courses = StorageService.get("courses");
        document.getElementById("student_course_count").innerText =
            `Available Courses: ${courses.length}`;
        document.getElementById("student_courses_container").innerHTML =
            courses.map(c => `
        <div class="p-4 border rounded bg-white">
          <h3 class="font-bold">${c.title}</h3>
          <p>${c.description}</p>
        </div>
      `).join("");
    }
    bindProfileSave() {
        document.getElementById("btn_student_save_profile")?.addEventListener("click", () => {
            const profile = {
                name: document.getElementById("student_name").value,
                email: document.getElementById("student_email").value,
                password: document.getElementById("student_password").value,
                phone: document.getElementById("student_phone").value,
                gender: document.getElementById("student_gender").value,
                dob: document.getElementById("student_dob").value,
                address: document.getElementById("student_address").value,
            };
            const users = StorageService.get("users");
            users.push({
                id: Date.now().toString(),
                ...profile,
                role: "student"
            });
            StorageService.set("users", users);
        });
    }
    bindTestimonial() {
        document.getElementById("btn_submit_testimonial")?.addEventListener("click", () => {
            const testimonials = StorageService.get("testimonials");
            testimonials.push({
                id: Date.now().toString(),
                courseId: document.getElementById("testimonial_course_id").value,
                rating: Number(document.getElementById("testimonial_rating").value),
                message: document.getElementById("testimonial_message").value
            });
            StorageService.set("testimonials", testimonials);
        });
    }
}
//# sourceMappingURL=studentController.js.map