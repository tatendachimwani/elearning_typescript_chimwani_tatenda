// ==============================
// 📦 LOAD DATA
// ==============================
let courses = JSON.parse(localStorage.getItem("courses") || "[]");
let users = JSON.parse(localStorage.getItem("users") || "[]");
let enrollments = JSON.parse(localStorage.getItem("enrollments") || "[]");
let testimonials = JSON.parse(localStorage.getItem("testimonials") || "[]");
// ==============================
// 📊 STAT ELEMENTS
// ==============================
const statCourses = document.getElementById("stat_courses");
const statStudents = document.getElementById("stat_students");
const statEnrollments = document.getElementById("stat_enrollments");
// ==============================
// ⭐ CONTAINERS
// ==============================
const featuredContainer = document.getElementById("featured_courses");
const topContainer = document.getElementById("top_courses");
const instructorsContainer = document.getElementById("instructors");
// ==============================
// 📊 STATS LOGIC
// ==============================
function loadStats() {
    const totalCourses = courses.length;
    const totalStudents = users.filter((u) => u.role === "student").length;
    const totalEnrollments = enrollments.length;
    statCourses.textContent = String(totalCourses);
    statStudents.textContent = String(totalStudents);
    statEnrollments.textContent = String(totalEnrollments);
}
// ==============================
// ⭐ FEATURED COURSES
// ==============================
function renderFeaturedCourses() {
    const featured = courses.slice(0, 6);
    featuredContainer.innerHTML = featured.map((c) => `
    <div class="bg-white p-4 rounded-xl shadow border border-blue-100">
      <h3 class="font-bold text-blue-900">${c.title}</h3>
      <p class="text-sm text-gray-600">${c.description}</p>

      <div class="text-xs text-gray-500 mt-2">
        💰 ${c.fee} | ⏱ ${c.duration}
      </div>

      <button class="mt-3 bg-blue-700 text-white px-3 py-1 rounded text-sm">
        View Course
      </button>
    </div>
  `).join("");
}
// ==============================
// 🔥 TOP COURSES (by rating)
// ==============================
function renderTopCourses() {
    const sorted = [...courses].sort((a, b) => {
        return (b.rating || 0) - (a.rating || 0);
    });
    topContainer.innerHTML = sorted.slice(0, 6).map((c) => `
    <div class="bg-white p-4 rounded-xl shadow border border-blue-100">
      <h3 class="font-bold text-blue-900">${c.title}</h3>

      <p class="text-sm text-gray-600">${c.description}</p>

      <div class="text-xs text-yellow-600 mt-2">
        ⭐ Rating: ${c.rating || "N/A"}
      </div>
    </div>
  `).join("");
}
// ==============================
// 👨‍🏫 INSTRUCTORS
// ==============================
function renderInstructors() {
    const instructors = users.filter((u) => u.role === "instructor");
    instructorsContainer.innerHTML = instructors.slice(0, 6).map((i) => `
    <div class="bg-white p-4 rounded-xl shadow border border-blue-100 text-center">
      <div class="font-bold text-blue-900">${i.name}</div>
      <div class="text-sm text-gray-600">${i.email}</div>
      <div class="text-xs text-gray-500 mt-1">Instructor</div>
    </div>
  `).join("");
}
// ==============================
// 🚀 INIT
// ==============================
function initLandingPage() {
    loadStats();
    renderFeaturedCourses();
    renderTopCourses();
    renderInstructors();
}
initLandingPage();
export {};
//# sourceMappingURL=main.js.map