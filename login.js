document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    const errorMessage = document.getElementById("error-message");

    // --- SET YOUR USERNAME AND PASSWORD HERE ---
    const CORRECT_USERNAME = "admin";
    const CORRECT_PASSWORD = "Password123!"; // Change this!
    // -------------------------------------------

    loginForm.addEventListener("submit", (event) => {
        // Stop the form from submitting normally
        event.preventDefault();

        // Get the values from the form
        const username = event.target.username.value;
        const password = event.target.password.value;

        // Check if the username and password are correct
        if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
            
            // --- This is the "Key" ---
            // We save a "key" in the browser's session memory.
            // This key is lost when the browser tab is closed.
            sessionStorage.setItem("isLoggedIn", "true");

            // --- This is the "Link" ---
            // Send the user to the main search page.
            window.location.href = "search.html";

        } else {
            // Show an error message
            errorMessage.textContent = "Invalid username or password.";
        }
    });
});