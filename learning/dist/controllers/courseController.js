import { StorageService } from "../services/storageService";
export class CoursesController {
    init() {
        this.loadCourses();
    }
    loadCourses() {
        const courses = StorageService.get("courses");
        const container = document.getElementById("courses_container");
        const count = document.getElementById("courses_count");
        count.innerText = `Total Courses: ${courses.length}`;
        container.innerHTML = courses.map(c => `
      <div class="p-4 border rounded bg-white">
        <h3 class="font-bold">${c.title}</h3>
        <p>${c.description || ""}</p>
        <div>💰 ${c.fee}</div>
        <div>⭐ ${"⭐".repeat(c.rating || 0)}</div>
      </div>
    `).join("");
    }
}
//# sourceMappingURL=courseController.js.map