 /**
  * =========================
  * COURSE INTERFACE
  * =========================
  */

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  fee: number;
  rating: number;
  instructor: string;
  createdAt: string;
}

/**
 * =========================
 * STORAGE LAYER
 * =========================
 */

class CourseStore {
  private static KEY = "courses";

  static getAll(): Course[] {
    return JSON.parse(localStorage.getItem(this.KEY) || "[]");
  }

  static saveAll(courses: Course[]) {
    localStorage.setItem(this.KEY, JSON.stringify(courses));
  }

  static add(course: Course) {
    const courses = this.getAll();
    courses.push(course);
    this.saveAll(courses);
  }
}

/**
 * =========================
 * SERVICE LAYER
 * =========================
 */

class CourseService {

  static getCourses(): Course[] {
    return CourseStore.getAll();
  }

  static createCourse(
    data: Omit<Course, "id" | "createdAt">
  ): Course {

    const newCourse: Course = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...data
    };

    CourseStore.add(newCourse);
    return newCourse;
  }

  static getTopCourses(limit = 3): Course[] {
    return this.getCourses()
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }

  static findById(id: string): Course | undefined {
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
  static renderCourses(containerId: string) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const courses = CourseService.getCourses();

    container.innerHTML = courses.map(course => this.card(course)).join("");
  }

  /**
   * COUNT DISPLAY
   */
  static renderCount(countId: string) {
    const el = document.getElementById(countId);
    if (!el) return;

    const courses = CourseService.getCourses();
    el.innerText = `Total Courses: ${courses.length}`;
  }

  /**
   * COURSE CARD TEMPLATE
   */
  static card(course: Course): string {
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
      const target = e.target as HTMLElement;

      if (!target.classList.contains("enroll-btn")) return;

      const courseId = target.getAttribute("data-id");
      if (!courseId) return;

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