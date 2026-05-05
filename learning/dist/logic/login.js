const form = document.getElementById("login_form");
const emailEl = document.getElementById("login_email");
const passwordEl = document.getElementById("login_password");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailEl.value.trim();
    const password = passwordEl.value.trim();
    // EMPTY CHECK
    if (!email || !password) {
        alert("❌ Please fill in all fields");
        return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
        alert("❌ Invalid email or password");
        return;
    }
    // DEFAULT ROLE = student
    const role = user.role || "student";
    const sessionUser = {
        ...user,
        role
    };
    localStorage.setItem("currentUser", JSON.stringify(sessionUser));
    alert("✅ Login successful!");
    // REDIRECT BY ROLE
    if (role === "admin") {
        window.location.href = "admin-dashboard.html";
    }
    else if (role === "instructor") {
        window.location.href = "instructor-dashboard.html";
    }
    else {
        window.location.href = "student-dashboard.html";
    }
});
export {};
//# sourceMappingURL=login.js.map