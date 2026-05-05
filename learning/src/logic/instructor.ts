// ==============================
// 🧭 NAVIGATION SYSTEM
// ==============================

// NAV LINKS
const navDashboard = document.getElementById("nav_instructor_dashboard");
const navCourses = document.getElementById("nav_instructor_courses");
const navStudents = document.getElementById("nav_instructor_students");
const navPosts = document.getElementById("nav_instructor_posts");
const navTestimonials = document.getElementById("nav_instructor_testimonials");
const navProfile = document.getElementById("nav_instructor_profile");

// SECTIONS (IMPORTANT: assign IDs in HTML if missing)
const sectionCourses = document.querySelector("section:nth-of-type(2)") as HTMLElement;
const sectionStudents = document.querySelector("section:nth-of-type(3)") as HTMLElement;
const sectionCreatePost = document.querySelector("section:nth-of-type(4)") as HTMLElement;
const sectionPosts = document.querySelector("section:nth-of-type(5)") as HTMLElement;
const sectionProfile = document.getElementById("section_profile") as HTMLElement;
const sectionTestimonials = document.querySelector("section:nth-of-type(6)") as HTMLElement;

// STORE ALL SECTIONS
const allSections = [
  sectionCourses,
  sectionStudents,
  sectionCreatePost,
  sectionPosts,
  sectionProfile,
  sectionTestimonials
];

// HIDE ALL
function hideAllSections() {
  allSections.forEach(sec => sec.classList.add("hidden"));
}

// ==============================
// 🎯 NAV CLICK EVENTS
// ==============================

navDashboard?.addEventListener("click", () => {
  hideAllSections();
});

navCourses?.addEventListener("click", () => {
  hideAllSections();
  sectionCourses.classList.remove("hidden");
});

navStudents?.addEventListener("click", () => {
  hideAllSections();
  sectionStudents.classList.remove("hidden");
});

navPosts?.addEventListener("click", () => {
  hideAllSections();
  sectionCreatePost.classList.remove("hidden");
  sectionPosts.classList.remove("hidden");
});

navTestimonials?.addEventListener("click", () => {
  hideAllSections();
  sectionTestimonials.classList.remove("hidden");
});

navProfile?.addEventListener("click", () => {
  hideAllSections();
  sectionProfile.classList.remove("hidden");
});



// ==============================
// 🔐 AUTH PROTECTION
// ==============================
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

if (!currentUser || currentUser.role !== "instructor") {
  window.location.href = "login.html";
}

// ==============================
// 📦 LOAD DATA
// ==============================
let users = JSON.parse(localStorage.getItem("users") || "[]");
let courses = JSON.parse(localStorage.getItem("courses") || "[]");
let posts = JSON.parse(localStorage.getItem("posts") || "[]");
let testimonials = JSON.parse(localStorage.getItem("testimonials") || "[]");

// ==============================
// 📊 ELEMENTS
// ==============================
const coursesContainer = document.getElementById("instructor_courses_container") as HTMLElement;
const studentsContainer = document.getElementById("instructor_students_container") as HTMLElement;
const postsContainer = document.getElementById("instructor_posts_container") as HTMLElement;
const testimonialsContainer = document.getElementById("instructor_testimonials_container") as HTMLElement;

// ==============================
// 📚 INSTRUCTOR COURSES LOGIC
// ==============================

const courseTitle = document.getElementById("course_title") as HTMLInputElement;
const courseDesc = document.getElementById("course_description") as HTMLInputElement;
const courseFee = document.getElementById("course_fee") as HTMLInputElement;
const courseDuration = document.getElementById("course_duration") as HTMLInputElement;

const createCourseBtn = document.getElementById("btn_create_course")!;
const emptyState = document.getElementById("courses_empty_state")!;

// LOAD

// CREATE COURSE
createCourseBtn.addEventListener("click", () => {
  const title = courseTitle.value.trim();
  const description = courseDesc.value.trim();
  const fee = courseFee.value.trim();
  const duration = courseDuration.value.trim();

  if (!title || !description || !fee || !duration) {
    alert("❌ Please fill all fields");
    return;
  }

  const newCourse = {
    id: "c_" + Date.now(),
    title,
    description,
    fee,
    duration,
    instructorId: currentUser.id,
    hidden: false
  };

  courses.push(newCourse);
  localStorage.setItem("courses", JSON.stringify(courses));

  courseTitle.value = "";
  courseDesc.value = "";
  courseFee.value = "";
  courseDuration.value = "";

  renderCourses();
});

// TOGGLE VISIBILITY
(window as any).toggleCourse = (id: string) => {
  courses = courses.map((c: any) =>
    c.id === id ? { ...c, hidden: !c.hidden } : c
  );

  localStorage.setItem("courses", JSON.stringify(courses));
  renderCourses();
};

// DELETE COURSE
(window as any).deleteCourse = (id: string) => {
  if (!confirm("Delete this course?")) return;

  courses = courses.filter((c: any) => c.id !== id);
  localStorage.setItem("courses", JSON.stringify(courses));

  renderCourses();
};

// RENDER COURSES
function renderCourses() {
  const myCourses = courses.filter((c: any) => c.instructorId === currentUser.id);

  if (!myCourses.length) {
    coursesContainer.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  coursesContainer.innerHTML = myCourses.map((c: any) => `
    <div class="bg-gray-50 p-3 rounded flex justify-between items-start ${c.hidden ? "opacity-40" : ""}">

      <div>
        <div class="font-bold">${c.title}</div>
        <div class="text-sm text-gray-600">${c.description}</div>
        <div class="text-xs text-gray-500">
          💰 ${c.fee} | ⏱ ${c.duration}
        </div>
      </div>

      <div class="space-x-2">

        <button onclick="toggleCourse('${c.id}')"
          class="px-2 py-1 rounded text-white ${c.hidden ? "bg-green-600" : "bg-yellow-600"}">
          ${c.hidden ? "Show" : "Hide"}
        </button>

        <button onclick="deleteCourse('${c.id}')"
          class="bg-red-500 text-white px-2 py-1 rounded">
          Delete
        </button>

      </div>
    </div>
  `).join("");
}

// INIT
renderCourses();

// ==============================
// 👨‍🎓 STUDENTS (from assigned courses)
// ==============================
function renderStudents() {
  const enrolledStudents = users.filter((u: any) => u.role === "student");

  if (enrolledStudents.length === 0) {
    studentsContainer.innerHTML = `<p class="text-gray-500">No students found</p>`;
    return;
  }

  studentsContainer.innerHTML = enrolledStudents.map((s: any) => `
    <div class="bg-gray-50 p-3 rounded">
      ${s.name} (${s.email})
    </div>
  `).join("");
}

// ==============================
// 📝 POSTS (created by this instructor)
// ==============================
// 📌 ELEMENTS
// ==============================
const postInput = document.getElementById("instructor_post_text") as HTMLTextAreaElement;
const postBtn = document.getElementById("btn_create_post") as HTMLButtonElement;

// ==============================
// 📢 CREATE POST
// ==============================
postBtn.addEventListener("click", () => {
  if (!currentUser || currentUser.role !== "instructor") {
    alert("❌ Not allowed");
    return;
  }

  const text = postInput.value.trim();

  if (!text) {
    alert("❌ Post cannot be empty");
    return;
  }

  const newPost = {
    id: "p_" + Date.now(),
    text,
    date: new Date().toLocaleString(),
    authorId: currentUser.id,
    hidden: false
  };

  posts.push(newPost);
  savePosts();

  postInput.value = "";
  renderPosts();
});

// ==============================
// 📢 SAVE
// ==============================
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// ==============================
// 📢 RENDER POSTS
// ==============================
function renderPosts() {
  if (!postsContainer) return;

  const myPosts = posts.filter((p: any) => p.authorId === currentUser.id);

  if (myPosts.length === 0) {
    postsContainer.innerHTML = `<p class="text-gray-500">No posts yet</p>`;
    return;
  }

  postsContainer.innerHTML = myPosts.map((p: any) => `
    <div class="bg-gray-50 p-3 rounded flex justify-between items-start ${p.hidden ? "opacity-40" : ""}">

      <div>
        <div class="text-gray-800">${p.text}</div>
        <div class="text-xs text-gray-500">${p.date}</div>
      </div>

      <div class="space-x-2">

        <!-- HIDE / SHOW -->
        <button onclick="togglePost('${p.id}')"
          class="px-2 py-1 text-white rounded ${p.hidden ? "bg-green-600" : "bg-yellow-600"}">
          ${p.hidden ? "Show" : "Hide"}
        </button>

        <!-- EDIT -->
        <button onclick="editPost('${p.id}')"
          class="bg-blue-500 text-white px-2 py-1 rounded">
          Edit
        </button>

        <!-- DELETE -->
        <button onclick="deletePost('${p.id}')"
          class="bg-red-500 text-white px-2 py-1 rounded">
          Delete
        </button>

      </div>

    </div>
  `).join("");
}

// ==============================
// 🙈 TOGGLE HIDE
// ==============================
(window as any).togglePost = (id: string) => {
  posts = posts.map((p: any) =>
    p.id === id ? { ...p, hidden: !p.hidden } : p
  );

  savePosts();
  renderPosts();
};

// ==============================
// ✏️ EDIT POST
// ==============================
(window as any).editPost = (id: string) => {
  const post = posts.find((p: any) => p.id === id);

  if (!post) return;

  const newText = prompt("Edit post:", post.text);

  if (!newText) return;

  posts = posts.map((p: any) =>
    p.id === id ? { ...p, text: newText } : p
  );

  savePosts();
  renderPosts();
};

// ==============================
// ❌ DELETE POST
// ==============================
(window as any).deletePost = (id: string) => {
  if (!confirm("Delete this post?")) return;

  posts = posts.filter((p: any) => p.id !== id);

  savePosts();
  renderPosts();
};

// ==============================
// 🚀 INIT
// ==============================
renderPosts();

// ==============================
// ⭐ TESTIMONIALS
// ==============================
function renderTestimonials() {
  const myTestimonials = testimonials.filter((t: any) => t.instructorId === currentUser.id);

  if (myTestimonials.length === 0) {
    testimonialsContainer.innerHTML = `<p class="text-gray-500">No testimonials</p>`;
    return;
  }

  testimonialsContainer.innerHTML = myTestimonials.map((t: any) => `
    <div class="bg-gray-50 p-3 rounded">
      ⭐ ${t.rating}
      <div>${t.message}</div>
    </div>
  `).join("");
}

// ==============================
// 👤 PROFILE LOGIC (FULL)
// ==============================

// ELEMENTS
const nameEl = document.getElementById("profile_name") as HTMLInputElement;
const emailEl = document.getElementById("profile_email") as HTMLInputElement;
const passwordEl = document.getElementById("profile_password") as HTMLInputElement;
const phoneEl = document.getElementById("profile_phone") as HTMLInputElement;
const addressEl = document.getElementById("profile_address") as HTMLTextAreaElement;

const saveBtn = document.getElementById("btn_save_profile") as HTMLButtonElement;

// LOAD USERS

// ==============================
// 🔄 LOAD PROFILE DATA
// ==============================
function loadProfile() {
  if (!currentUser) return;

  nameEl.value = currentUser.name || "";
  emailEl.value = currentUser.email || "";
  passwordEl.value = currentUser.password || "";
  phoneEl.value = currentUser.phone || "";
  addressEl.value = currentUser.address || "";
}

// ==============================
// 💾 SAVE PROFILE
// ==============================
saveBtn.addEventListener("click", () => {
  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const password = passwordEl.value.trim();
  const phone = phoneEl.value.trim();
  const address = addressEl.value.trim();

  if (!name || !email || !password) {
    alert("❌ Name, Email and Password are required");
    return;
  }

  // UPDATE USERS ARRAY
  users = users.map((u: any) =>
    u.id === currentUser.id
      ? { ...u, name, email, password, phone, address }
      : u
  );

  // UPDATE CURRENT USER SESSION
  currentUser.name = name;
  currentUser.email = email;
  currentUser.password = password;
  currentUser.phone = phone;
  currentUser.address = address;

  // SAVE TO STORAGE
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  alert("✅ Profile updated successfully");
});

// INIT
loadProfile();


// ==============================
// 📊 INSTRUCTOR STATS
// ==============================

const courseCountEl = document.getElementById("instructor_course_count") as HTMLElement;
const studentCountEl = document.getElementById("instructor_student_count") as HTMLElement;
const postCountEl = document.getElementById("instructor_post_count") as HTMLElement;

function renderStats() {
  if (!currentUser) return;

  // COURSES (only mine)
  const myCourses = courses.filter(
    (c: any) => c.instructorId === currentUser.id
  );

  // POSTS (only mine)
  const myPosts = posts.filter(
    (p: any) => p.authorId === currentUser.id
  );

  // STUDENTS (basic)
  const students = users.filter(
    (u: any) => u.role === "student"
  );

  // UPDATE UI
  courseCountEl.innerHTML = `Courses: ${myCourses.length}`;
  studentCountEl.innerHTML = `Students: ${students.length}`;
  postCountEl.innerHTML = `Posts: ${myPosts.length}`;
}

// ==============================
// 🚪 LOGOUT
// ==============================
const logoutBtn = document.getElementById("btn_logout");

logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});

// ==============================
// 🚀 INIT
// ==============================
function renderAll() {
  renderCourses();
  renderStudents();
  renderPosts();
  renderTestimonials();
  renderStats();
}

renderAll();