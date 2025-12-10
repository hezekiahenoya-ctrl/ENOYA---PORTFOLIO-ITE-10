// Login Function
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "ENOYA" && pass === "ENOYA123") {
        window.location.href = "home.html"; // redirect to home page
    } else {
        document.getElementById("error").innerText = "Invalid username or password!";
    }
}

// Logout Function
function logout() {
    window.location.href = "index.html";
}

// Dark Mode Toggle
const darkModeBtn = document.getElementById("darkModeToggle");
if(darkModeBtn){
    darkModeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")) {
            darkModeBtn.textContent = "☀️ Light Mode";
        } else {
            darkModeBtn.textContent = "🌙 Dark Mode";
        }
    });
}
