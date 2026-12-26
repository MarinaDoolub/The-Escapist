// Validate login details and start an authenticated session.
document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const form = event.target;
    const f = form.elements; // fields by their name attribute

    // Clear previous errors
    for (const input of form.querySelectorAll("input")) input.setCustomValidity("");

    const username = f.username.value.trim();
    const password = f.password.value;

    // Show an error bubble on a specific field
    const showError = (input, message) => {
        input.setCustomValidity(message);
        input.reportValidity();
        return false;
    };

    // Check username and password against accounts saved in local storage.
    const checkUsernameExists = () => {
        return localStorage.getItem(username) !== null || showError(f.username, "Username does not exist. Please register first.");
    };

    const checkPasswordMatch = () => {
        const storedUser = JSON.parse(localStorage.getItem(username));
        return storedUser && storedUser.password === password || showError(f.password, "Incorrect password. Please try again.");
    };

    // If either the username does not exist or the password does not match, do not proceed with login.
    if (!checkUsernameExists() || !checkPasswordMatch()) {
        return;
    }

    // Start the session and return to the requested protected page.
    sessionStorage.setItem("currentUser", username);
    const requestedPage = sessionStorage.getItem("postLoginRedirect");
    sessionStorage.removeItem("postLoginRedirect");
    const destination = ["game.html", "rankings.html"].includes(requestedPage)
        ? requestedPage
        : "game.html";
    window.location.href = destination;

});

// Clear validation messages when the user edits the form.
document.querySelectorAll("#login-form input").forEach(input => {
    input.addEventListener("input", () => input.setCustomValidity(""));
});
