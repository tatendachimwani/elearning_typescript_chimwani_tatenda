// ==============================
// 🔐 AUTH PROTECTION
// ==============================
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

if (!currentUser || currentUser.role !== "student") {
  window.location.href = "login.html";
}

// ==============================
// 📦 LOAD DATA
// ==============================
let users = JSON.parse(localStorage.getItem("users") || "[]");
let courses = JSON.parse(localStorage.getItem("courses") || "[]");
let testimonials = JSON.parse(localStorage.getItem("testimonials") || "[]");

// ==============================
// 📊 ELEMENTS
// ==============================
const courseCountEl = document.getElementById("student_course_count")!;
const coursesContainer = document.getElementById("student_courses_container")!;

// PROFILE
const nameEl = document.getElementById("student_name") as HTMLInputElement;
const emailEl = document.getElementById("student_email") as HTMLInputElement;
const passwordEl = document.getElementById("student_password") as HTMLInputElement;
const phoneEl = document.getElementById("student_phone") as HTMLInputElement;
const genderEl = document.getElementById("student_gender") as HTMLSelectElement;
const dobEl = document.getElementById("student_dob") as HTMLInputElement;
const addressEl = document.getElementById("student_address") as HTMLTextAreaElement;
const saveBtn = document.getElementById("btn_student_save_profile")!;

// TESTIMONIAL
const testimonialCourseId = document.getElementById("testimonial_course_id") as HTMLInputElement;
const testimonialRating = document.getElementById("testimonial_rating") as HTMLSelectElement;
const testimonialMessage = document.getElementById("testimonial_message") as HTMLTextAreaElement;
const testimonialBtn = document.getElementById("btn_submit_testimonial")!;

// ==============================
// 👤 LOAD PROFILE
// ==============================
function loadProfile() {
  nameEl.value = currentUser.name || "";
  emailEl.value = currentUser.email || "";
  passwordEl.value = currentUser.password || "";
  phoneEl.value = currentUser.phone || "";
  genderEl.value = currentUser.gender || "";
  dobEl.value = currentUser.dob || "";
  addressEl.value = currentUser.address || "";
}

// ==============================
// 💾 SAVE PROFILE
// ==============================
saveBtn.addEventListener("click", () => {
  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const password = passwordEl.value.trim();

  if (!name || !email || !password) {
    alert("❌ Name, Email, Password required");
    return;
  }

  const updatedUser = {
    ...currentUser,
    name,
    email,
    password,
    phone: phoneEl.value,
    gender: genderEl.value,
    dob: dobEl.value,
    address: addressEl.value
  };

  users = users.map((u: any) =>
    u.id === currentUser.id ? updatedUser : u
  );

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));

  alert("✅ Profile updated");
});

// ==============================
// 📚 RENDER COURSES
// ==============================
function renderCourses() {
  const visibleCourses = courses.filter((c: any) => !c.hidden);

  if (visibleCourses.length === 0) {
    coursesContainer.innerHTML = `<p class="text-gray-500">No courses available</p>`;
    return;
  }

  coursesContainer.innerHTML = visibleCourses.map((c: any) => `
    <div class="bg-white p-4 rounded-xl shadow border border-blue-100">

      <div class="font-bold text-blue-900">${c.title}</div>
      <div class="text-sm text-gray-600 mb-2">${c.description}</div>

      <div class="text-xs text-gray-500 mb-3">
        💰 ${c.fee || "Free"} | ⏱ ${c.duration || "-"}
      </div>

      <button onclick="enrollCourse('${c.id}')"
        class="bg-green-600 text-white px-3 py-1 rounded">
        Enroll
      </button>

    </div>
  `).join("");
}

// ==============================
// 🎓 ENROLL COURSE
// ==============================
(window as any).enrollCourse = (courseId: string) => {
  let enrolled = currentUser.enrolledCourses || [];

  if (enrolled.includes(courseId)) {
    alert("⚠️ Already enrolled");
    return;
  }

  enrolled.push(courseId);
  currentUser.enrolledCourses = enrolled;

  users = users.map((u: any) =>
    u.id === currentUser.id ? currentUser : u
  );

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  renderStats();
};

// ==============================
// 📊 STATS
// ==============================
function renderStats() {
  const enrolled = currentUser.enrolledCourses || [];
  courseCountEl.innerHTML = `Enrolled Courses: ${enrolled.length}`;
}

// ==============================
// ⭐ TESTIMONIAL
// ==============================
testimonialBtn.addEventListener("click", () => {
  const message = testimonialMessage.value.trim();

  if (!message) {
    alert("❌ Message required");
    return;
  }

  const newTestimonial = {
    id: "t_" + Date.now(),
    studentId: currentUser.id,
    instructorId: null,
    courseId: testimonialCourseId.value || null,
    rating: testimonialRating.value,
    message
  };

  testimonials.push(newTestimonial);
  localStorage.setItem("testimonials", JSON.stringify(testimonials));

  testimonialMessage.value = "";
  testimonialCourseId.value = "";

  alert("✅ Testimonial submitted");
});

// ==============================
// 🧭 NAVIGATION (FIXED)
// ==============================

const navDashboard = document.getElementById("nav_student_dashboard");
const navCourses = document.getElementById("nav_student_courses");
const navProfile = document.getElementById("nav_student_profile");
const navTestimonials = document.getElementById("nav_student_testimonials");

// SECTIONS
const sectionProfile = document.querySelector("section:nth-of-type(1)") as HTMLElement;
const sectionCourses = document.querySelector("section:nth-of-type(2)") as HTMLElement;
const sectionTestimonial = document.querySelector("section:nth-of-type(3)") as HTMLElement;

const allSections = [sectionProfile, sectionCourses, sectionTestimonial];

function hideAll() {
  allSections.forEach(s => s.classList.add("hidden"));
}

navDashboard?.addEventListener("click", () => {
  hideAll();
});

navCourses?.addEventListener("click", () => {
  hideAll();
  sectionCourses.classList.remove("hidden");
});

navProfile?.addEventListener("click", () => {
  hideAll();
  sectionProfile.classList.remove("hidden");
});

navTestimonials?.addEventListener("click", () => {
  hideAll();
  sectionTestimonial.classList.remove("hidden");
});

// ==============================
// 🚀 INIT
// ==============================
function init() {
  loadProfile();
  renderCourses();
  renderStats();
}

init();