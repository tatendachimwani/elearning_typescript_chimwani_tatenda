/**
 * =========================
 * COURSE INTERFACE
 * =========================
 */
/**
 * =========================
 * STORAGE LAYER
 * =========================
 */
class CourseStore {
    static getAll() {
        return JSON.parse(localStorage.getItem(this.KEY) || "[]");
    }
    static saveAll(courses) {
        localStorage.setItem(this.KEY, JSON.stringify(courses));
    }
    static add(course) {
        const courses = this.getAll();
        courses.push(course);
        this.saveAll(courses);
    }
}
CourseStore.KEY = "courses";
/**
 * =========================
 * SERVICE LAYER
 * =========================
 */
class CourseService {
    static getCourses() {
        return CourseStore.getAll();
    }
    static createCourse(data) {
        const newCourse = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...data
        };
        CourseStore.add(newCourse);
        return newCourse;
    }
    static getTopCourses(limit = 3) {
        return this.getCourses()
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit);
    }
    static findById(id) {
        return this.getCourses().find(c => c.id === id);
    }
}
/**
 * =========================
 * CONTROLLER LAYER
 * =========================
 */
class CourseController {
    /**
     * INIT APP
     */
    static init() {
        document.addEventListener("DOMContentLoaded", () => {
            this.renderCourses("courses_container");
            this.renderCount("courses_count");
            this.attachEnrollHandler();
        });
    }
    /**
     * RENDER COURSES
     */
    static renderCourses(containerId) {
        const container = document.getElementById(containerId);
        if (!container)
            return;
        const courses = CourseService.getCourses();
        container.innerHTML = courses.map(course => this.card(course)).join("");
    }
    /**
     * COUNT DISPLAY
     */
    static renderCount(countId) {
        const el = document.getElementById(countId);
        if (!el)
            return;
        const courses = CourseService.getCourses();
        el.innerText = `Total Courses: ${courses.length}`;
    }
    /**
     * COURSE CARD TEMPLATE
     */
    static card(course) {
        return `
      <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col justify-between">

        <div>
          <h2 class="text-lg font-bold text-blue-900">
            ${course.title}
          </h2>

          <p class="text-sm text-gray-600 mt-2">
            ${course.description}
          </p>

          <div class="mt-3 text-sm text-gray-700 space-y-1">

            <div>⏱ Duration: ${course.duration}</div>
            <div>💰 Fee: $${course.fee}</div>
            <div>⭐ Rating: ${"⭐".repeat(course.rating)}</div>
            <div>👨‍🏫 Instructor: ${course.instructor}</div>

          </div>
        </div>

        <button
          class="enroll-btn mt-4 bg-blue-700 hover:bg-blue-800 text-white py-2 rounded-lg transition"
          data-id="${course.id}">
          Enroll Now
        </button>

      </div>
    `;
    }
    /**
     * =========================
     * ENROLL LOGIC (IMPORTANT)
     * =========================
     */
    static attachEnrollHandler() {
        document.addEventListener("click", (e) => {
            const target = e.target;
            if (!target.classList.contains("enroll-btn"))
                return;
            const courseId = target.getAttribute("data-id");
            if (!courseId)
                return;
            // store selected course (optional future use)
            localStorage.setItem("selected_course", courseId);
            // redirect to login page
            window.location.href = "../pages/student-dashboard.html";
        });
    }
}
/**
 * =========================
 * BOOTSTRAP APP
 * =========================
 */
CourseController.init();
export {};
//# sourceMappingURL=course.js.map