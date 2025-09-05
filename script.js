// script.js

// Show welcome message when page loads
window.onload = function () {
    alert("Welcome to Renewable Energy Website! 🌍⚡");
};

// Toggle Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Contact form submission simulation
function submitForm(event) {
    event.preventDefault(); // prevent page refresh
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name && email) {
        alert("Thank you " + name + "! We will contact you at " + email);
    } else {
        alert("Please fill in all fields.");
    }
}
