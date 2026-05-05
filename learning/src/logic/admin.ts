// ==============================
// 🔐 AUTH PROTECTION
// ==============================
const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

if (!currentUser || currentUser.role !== "admin") {
  window.location.href = "login.html";
}

// ==============================
// 📦 LOAD DATA
// ==============================
let users = JSON.parse(localStorage.getItem("users") || "[]");
let courses = JSON.parse(localStorage.getItem("courses") || "[]");
let posts = JSON.parse(localStorage.getItem("posts") || "[]");
let testimonials = JSON.parse(localStorage.getItem("testimonials") || "[]");

// Ensure every user has a role (default = student)
users = users.map((u: any) => ({
  ...u,
  role: u.role || "student"
}));

localStorage.setItem("users", JSON.stringify(users));

// ==============================
// 📊 KPI STATS
// ==============================
const usersCount = document.getElementById("admin_users_count")!;
const coursesCount = document.getElementById("admin_courses_count")!;
const studentsCount = document.getElementById("admin_students_count")!;
const instructorsCount = document.getElementById("admin_instructors_count")!;

function renderStats() {
  const students = users.filter((u: any) => u.role === "student");
  const instructors = users.filter((u: any) => u.role === "instructor");

  usersCount.innerText = `Users: ${users.length}`;
  coursesCount.innerText = `Courses: ${courses.length}`;
  studentsCount.innerText = `Students: ${students.length}`;
  instructorsCount.innerText = `Instructors: ${instructors.length}`;
}

// ==============================
// 📚 COURSES (DELETE)
// ==============================

// ==============================
// 📚 COURSES STATE
// ==============================

// ==============================
// ELEMENTS
// ==============================
const titleEl = document.getElementById("course_title") as HTMLInputElement;
const descEl = document.getElementById("course_description") as HTMLInputElement;
const feeEl = document.getElementById("course_fee") as HTMLInputElement;
const durationEl = document.getElementById("course_duration") as HTMLInputElement;

const addBtn = document.getElementById("btn_add_course")!;
const container = document.getElementById("admin_courses_container")!;
const emptyState = document.getElementById("courses_empty_state")!;

// ==============================
// CREATE COURSE
// ==============================
addBtn.addEventListener("click", () => {
  const title = titleEl.value.trim();
  const description = descEl.value.trim();
  const fee = feeEl.value.trim();
  const duration = durationEl.value.trim();

  if (!title || !description || !fee || !duration) {
    alert("❌ Please fill in all course fields");
    return;
  }

  const newCourse = {
    id: "c_" + Date.now(),
    title,
    description,
    fee,
    duration,
    hidden: false
  };

  courses.push(newCourse);
  saveCourses();

  clearInputs();
  renderCourses();
});

// ==============================
// RENDER COURSES
// ==============================
function renderCourses() {
  if (courses.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  container.innerHTML = courses.map((c: any) => `
    <div class="flex justify-between items-center bg-gray-50 p-3 rounded
      ${c.hidden ? "opacity-40" : ""}">

      <div>
        <div class="font-bold">${c.title}</div>
        <div class="text-sm text-gray-500">${c.description}</div>
        <div class="text-xs text-gray-400">
          Fee: $${c.fee} | Duration: ${c.duration}
        </div>
      </div>

      <div class="space-x-2">

        <!-- HIDE / SHOW -->
        <button onclick="toggleCourse('${c.id}')"
          class="px-2 py-1 rounded text-white ${c.hidden ? "bg-green-600" : "bg-yellow-600"}">
          ${c.hidden ? "Show" : "Hide"}
        </button>

        <!-- EDIT -->
        <button onclick="editCourse('${c.id}')"
          class="bg-blue-500 text-white px-2 py-1 rounded">
          Edit
        </button>

        <!-- DELETE -->
        <button onclick="deleteCourse('${c.id}')"
          class="bg-red-500 text-white px-2 py-1 rounded">
          Delete
        </button>

      </div>
    </div>
  `).join("");
}

// ==============================
// TOGGLE HIDE / SHOW
// ==============================
(window as any).toggleCourse = (id: string) => {
  courses = courses.map((c: any) =>
    c.id === id ? { ...c, hidden: !c.hidden } : c
  );

  saveCourses();
  renderCourses();
};

// ==============================
// DELETE COURSE
// ==============================
(window as any).deleteCourse = (id: string) => {
  if (!confirm("Delete this course?")) return;

  courses = courses.filter((c: any) => c.id !== id);

  saveCourses();
  renderCourses();
};

// ==============================
// EDIT COURSE
// ==============================
(window as any).editCourse = (id: string) => {
  const course = courses.find((c: any) => c.id === id);
  if (!course) return;

  const newTitle = prompt("Edit title", course.title);
  const newDesc = prompt("Edit description", course.description);
  const newFee = prompt("Edit fee", course.fee);
  const newDuration = prompt("Edit duration", course.duration);

  if (!newTitle || !newDesc || !newFee || !newDuration) return;

  courses = courses.map((c: any) =>
    c.id === id
      ? {
          ...c,
          title: newTitle,
          description: newDesc,
          fee: newFee,
          duration: newDuration
        }
      : c
  );

  saveCourses();
  renderCourses();
};

// ==============================
// HELPERS
// ==============================
function saveCourses() {
  localStorage.setItem("courses", JSON.stringify(courses));
}

function clearInputs() {
  titleEl.value = "";
  descEl.value = "";
  feeEl.value = "";
  durationEl.value = "";
}

// ==============================
// INIT
// ==============================
renderCourses();

// ==============================
// 👨‍🎓 STUDENTS
// ==============================
const studentsContainer = document.getElementById("admin_students_container")!;

function renderStudents() {
  const students = users.filter((u: any) => u.role === "student");

  studentsContainer.innerHTML = students.map((s: any) => `
    <div class="flex justify-between bg-gray-50 p-3 rounded">
      <div>${s.name} (${s.email})</div>
      <button onclick="deleteUser('${s.id}')"
        class="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
    </div>
  `).join("");
}

// ==============================
// 👨‍🏫 INSTRUCTORS (CRUD)
// ==============================
const addInstructorBtn = document.getElementById("btn_add_instructor") as HTMLButtonElement;

const instructorNameEl = document.getElementById("instructor_name") as HTMLInputElement;
const instructorEmailEl = document.getElementById("instructor_email") as HTMLInputElement;
const instructorPasswordEl = document.getElementById("instructor_password") as HTMLInputElement;

// ==============================
// ➕ ADD INSTRUCTOR
// ==============================
addInstructorBtn.addEventListener("click", () => {
  const name = instructorNameEl.value.trim();
  const email = instructorEmailEl.value.trim();
  const password = instructorPasswordEl.value.trim();

  // 1. EMPTY CHECK
  if (!name || !email || !password) {
    alert("❌ Please fill in all fields");
    return;
  }

  // 2. LOAD USERS
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // 3. DUPLICATE EMAIL CHECK
  const exists = users.find((u: any) => u.email === email);
  if (exists) {
    alert("❌ Email already exists");
    return;
  }

  // 4. CREATE INSTRUCTOR OBJECT
  const newInstructor = {
    id: "i_" + Date.now(),
    name,
    email,
    password,
    role: "instructor"
  };

  // 5. SAVE TO LOCALSTORAGE
  users.push(newInstructor);
  localStorage.setItem("users", JSON.stringify(users));

  alert("✅ Instructor added successfully");

  // 6. CLEAR INPUTS
  instructorNameEl.value = "";
  instructorEmailEl.value = "";
  instructorPasswordEl.value = "";

  // 7. REFRESH UI (if you have it)
  renderAll();
});

// ==============================

// ==============================
// 👥 LOAD USERS
// ==============================

// ==============================
// 🎯 ELEMENT
// ==============================
const usersContainer = document.getElementById("admin_users_container") as HTMLElement;

// ==============================
// 📌 RENDER USERS
// ==============================
function renderUsers() {
  if (users.length === 0) {
    usersContainer.innerHTML = `<p class="text-gray-500">No users found</p>`;
    return;
  }

  usersContainer.innerHTML = users.map((u: any) => `
    <div class="flex justify-between bg-gray-50 p-3 rounded items-center">

      <div>
        <div class="font-semibold">${u.name}</div>
        <div class="text-sm text-gray-500">
          ${u.email} • <span class="font-bold">${u.role || "student"}</span>
        </div>
      </div>

      <div class="space-x-2">

        <!-- MAKE INSTRUCTOR -->
        <button onclick="makeInstructor('${u.id}')"
          class="bg-blue-500 text-white px-2 py-1 rounded">
          Instructor
        </button>

        <!-- DEMOTE -->
        <button onclick="makeStudent('${u.id}')"
          class="bg-yellow-500 text-white px-2 py-1 rounded">
          Student
        </button>

        <!-- DELETE -->
        <button onclick="deleteUser('${u.id}')"
          class="bg-red-500 text-white px-2 py-1 rounded">
          Delete
        </button>

      </div>

    </div>
  `).join("");
}

// ==============================
// 👨‍🏫 MAKE INSTRUCTOR
// ==============================
(window as any).makeInstructor = (id: string) => {
  users = users.map((u: any) =>
    u.id === id ? { ...u, role: "instructor" } : u
  );

  saveUsers();
  renderUsers();
};

// ==============================
// 👨‍🎓 MAKE STUDENT (DEMOTE)
// ==============================
(window as any).makeStudent = (id: string) => {
  users = users.map((u: any) =>
    u.id === id ? { ...u, role: "student" } : u
  );

  saveUsers();
  renderUsers();
};

// ==============================
// ❌ DELETE USER (SAFE ADMIN PROTECTION)
// ==============================
(window as any).deleteUser = (id: string) => {
  const user = users.find((u: any) => u.id === id);

  if (user?.role === "admin") {
    alert("❌ Cannot delete admin user");
    return;
  }

  if (!confirm("Delete this user?")) return;

  users = users.filter((u: any) => u.id !== id);
  saveUsers();
  renderUsers();
};

// ==============================
// 💾 SAVE USERS
// ==============================
function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

// ==============================
// 🚀 INIT
// ==============================
renderUsers();

// ==============================
// 📢 POSTS (CRUD)
// ==============================

const postInput = document.getElementById("admin_post_text") as HTMLTextAreaElement;
const postContainer = document.getElementById("admin_posts_container")!;
const postBtn = document.getElementById("btn_admin_create_post")!;

// ======================
// CREATE
// ======================
postBtn.addEventListener("click", () => {
  const text = postInput.value.trim();

  if (!text) {
    alert("❌ Post cannot be empty");
    return;
  }

  const newPost = {
    id: "p_" + Date.now(),
    text,
    date: new Date().toLocaleString(),
    hidden: false
  };

  posts.unshift(newPost);
  localStorage.setItem("posts", JSON.stringify(posts));

  postInput.value = "";
  renderPosts();
});

// ======================
// RENDER
// ======================
function renderPosts() {
  postContainer.innerHTML = posts.map((p: any) => `
    <div class="p-3 rounded border bg-gray-50 ${p.hidden ? 'opacity-40' : ''}">

      <div class="flex justify-between items-start">

        <div>
          <p class="font-medium">${p.text}</p>
          <p class="text-xs text-gray-500">${p.date}</p>
        </div>

        <div class="space-x-2">

          <!-- HIDE / SHOW -->
          <button onclick="togglePost('${p.id}')"
            class="px-2 py-1 rounded text-white ${p.hidden ? 'bg-green-600' : 'bg-yellow-600'}">
            ${p.hidden ? 'Show' : 'Hide'}
          </button>

          <!-- EDIT -->
          <button onclick="editPost('${p.id}')"
            class="px-2 py-1 rounded bg-blue-600 text-white">
            Edit
          </button>

          <!-- DELETE -->
          <button onclick="deletePost('${p.id}')"
            class="px-2 py-1 rounded bg-red-600 text-white">
            Delete
          </button>

        </div>
      </div>
    </div>
  `).join("");

  localStorage.setItem("posts", JSON.stringify(posts));
}

// ======================
// DELETE
// ======================
(window as any).deletePost = (id: string) => {
  posts = posts.filter((p: any) => p.id !== id);
  renderPosts();
};

// ======================
// HIDE / SHOW
// ======================
(window as any).togglePost = (id: string) => {
  posts = posts.map((p: any) =>
    p.id === id ? { ...p, hidden: !p.hidden } : p
  );
  renderPosts();
};

// ======================
// EDIT
// ======================
(window as any).editPost = (id: string) => {
  const post = posts.find((p: any) => p.id === id);
  if (!post) return;

  const updated = prompt("Edit post:", post.text);

  if (updated !== null && updated.trim() !== "") {
    posts = posts.map((p: any) =>
      p.id === id ? { ...p, text: updated } : p
    );
    renderPosts();
  }
};

// INIT
renderPosts();

// ==============================
// ==============================
// ⭐ LOAD TESTIMONIALS
// ==============================

// ==============================
// 🎯 ELEMENT
// ==============================
const testimonialsContainer = document.getElementById("admin_testimonials_container") as HTMLElement;

// ==============================
// 📌 RENDER TESTIMONIALS
// ==============================
function renderTestimonials() {
  if (testimonials.length === 0) {
    testimonialsContainer.innerHTML = `
      <p class="text-gray-500">No testimonials available</p>
    `;
    return;
  }

  testimonialsContainer.innerHTML = testimonials.map((t: any) => `
    <div class="flex justify-between bg-gray-50 p-3 rounded">

      <div>
        <div class="text-yellow-500">⭐ ${t.rating}</div>
        <div>${t.message}</div>
      </div>

      <button onclick="deleteTestimonial('${t.id}')"
        class="bg-red-500 text-white px-2 py-1 rounded">
        Delete
      </button>

    </div>
  `).join("");
}

// ==============================
// ❌ DELETE TESTIMONIAL
// ==============================
(window as any).deleteTestimonial = (id: string) => {
  testimonials = testimonials.filter((t: any) => t.id !== id);
  localStorage.setItem("testimonials", JSON.stringify(testimonials));
  renderTestimonials();
};

// ==============================
// 🚀 INIT
// ==============================
renderTestimonials();

// ==============================
// 🔄 RENDER ALL
// ==============================
function renderAll() {
  renderStats();
  renderCourses();
  renderStudents();
  renderInstructors();
  renderUsers();
  renderPosts();
  renderTestimonials();
}

renderAll();

function renderInstructors() {
  throw new Error("Function not implemented.");
}
