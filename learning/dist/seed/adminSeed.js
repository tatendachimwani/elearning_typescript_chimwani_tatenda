const users = JSON.parse(localStorage.getItem("users") || "[]");
// prevent duplicate admin
const exists = users.find((u) => u.email === "admin@lms.com");
if (!exists) {
    users.push({
        id: "u_admin_1",
        name: "System Admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin"
    });
    localStorage.setItem("users", JSON.stringify(users));
}
export {};
//# sourceMappingURL=adminSeed.js.map