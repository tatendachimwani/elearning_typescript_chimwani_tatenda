const logoutBtn = document.getElementById("btn_logout");
logoutBtn?.addEventListener("click", () => {
    // Clear session
    localStorage.removeItem("currentUser");
    // Optional: clear other session data
    // localStorage.clear();
    alert("You have been logged out");
    // Redirect to login page
    window.location.href = "login.html";
});
export {};
//# sourceMappingURL=logout.js.map