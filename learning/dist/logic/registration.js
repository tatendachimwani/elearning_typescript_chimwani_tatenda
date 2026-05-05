const form = document.getElementById("register_form");
// INPUTS
const nameEl = document.getElementById("reg_name");
const emailEl = document.getElementById("reg_email");
const passwordEl = document.getElementById("reg_password");
const confirmPasswordEl = document.getElementById("reg_confirm_password");
const phoneEl = document.getElementById("reg_phone");
const genderEl = document.getElementById("reg_gender");
const dobEl = document.getElementById("reg_dob");
const addressEl = document.getElementById("reg_address");
const termsEl = document.getElementById("reg_terms");
// SUBMIT EVENT
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const password = passwordEl.value.trim();
    const confirmPassword = confirmPasswordEl.value.trim();
    const phone = phoneEl.value.trim();
    const gender = genderEl.value;
    const dob = dobEl.value;
    const address = addressEl.value.trim();
    const terms = termsEl.checked;
    // DEBUG (uncomment if needed)
    console.log({ name, email, password, confirmPassword, phone, gender, dob, address });
    // ✅ FIXED EMPTY FIELD CHECK
    //   const requiredFields = [name, email, password, confirmPassword, phone, gender, dob, address];
    //   if (requiredFields.some(field => !field)) {
    //     alert("❌ Please fill in all fields");
    //     return;
    //   }
    // TERMS CHECK
    if (!terms) {
        alert("❌ You must accept Terms and Conditions");
        return;
    }
    // EMAIL VALIDATION
    if (!email.includes("@")) {
        alert("❌ Please enter a valid email address");
        return;
    }
    // PASSWORD MATCH
    if (password !== confirmPassword) {
        alert("❌ Passwords do not match");
        return;
    }
    // ALPHANUMERIC PASSWORD CHECK
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]{6,}$/;
    if (!passwordRegex.test(password)) {
        alert("❌ Password must be alphanumeric and at least 6 characters");
        return;
    }
    // PHONE VALIDATION
    const phoneRegex = /^[0-9+]{7,15}$/;
    if (!phoneRegex.test(phone)) {
        alert("❌ Invalid phone number");
        return;
    }
    // AGE VALIDATION (7+ years)
    const dobDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - dobDate.getFullYear();
    const monthDiff = today.getMonth() - dobDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
        age--;
    }
    if (age < 7) {
        alert("❌ You must be at least 7 years old to register");
        return;
    }
    // CHECK DUPLICATE EMAIL
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) {
        alert("❌ Email already registered");
        return;
    }
    // CREATE USER
    const newUser = {
        id: "u_" + Date.now(),
        name,
        email,
        password,
        phone,
        gender,
        dob,
        address,
        role: "student" // DEFAULT ROLE
    };
    // SAVE
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Registration successful!");
    window.location.href = "login.html";
});
export {};
//# sourceMappingURL=registration.js.map