// Validate and save a new player account.
document.getElementById("registration-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const form = event.target;
    const f = form.elements; // fields by their name attribute

    // Clear previous errors
    for (const input of form.querySelectorAll("input")) input.setCustomValidity("");

    const username = f.username.value.trim();
    const email = f.email.value.trim();
    const address = f.address.value.trim();
    const phonenumber = f["phone-number"].value.trim();
    const password = f.password.value;
    const confirmPassword = f.Confirmpassword.value;

    // Show an error bubble on a specific field
    const showError = (input, message) => {
        input.setCustomValidity(message);
        input.reportValidity();
        return false;
    };

    // Validate the submitted contact details and credentials.
    const checkEmailFormat = () => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email) || showError(f.email, "Please enter a valid email address.");
    };

    const checkAddressFormat = () => {
        // Letters (including accents), numbers, spaces and , . ' / # -
        const regex = /^[\p{L}\p{N}\s,.'\/#-]+$/u;
        return regex.test(address) || showError(f.address, "Please enter a valid address.");
    };

    // Check that the password and confirm password fields match.
    const checkPasswordMatch = () => {
        return password === confirmPassword || showError(f.Confirmpassword, "Passwords do not match. Please try again.");
    };

    // Check that the password meets strength requirements: at least 8 characters, including uppercase, lowercase, number, and special character.
    const checkPasswordStrength = () => {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return regex.test(password) || showError(f.password, "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character.");
    };

    // Check that the username is not already taken by another account.
    const checkUsernameAvailability = () => {
        return localStorage.getItem(username) === null || showError(f.username, "Username is already taken. Please choose a different username.");
    };

    // Validate the phone number format, allowing an optional + and 7 to 15 digits, ignoring spaces, hyphens, dots, and brackets.
    const checkPhoneFormat = () => {
    // Remove spaces, hyphens, dots and brackets, then allow an optional + and 7 to 15 digits
    const cleaned = phonenumber.replace(/[\s\-().]/g, "");
    const regex = /^\+?\d{7,15}$/;
    return regex.test(cleaned) || showError(f["phone-number"], "Please enter a valid phone number, with the country code if outside Mauritius (e.g. +33 6 12 34 56 78).");
    };

    // Prevent accounts from sharing an email address.
    const checkEmailAvailability = () => {
        for (let i = 0; i < localStorage.length; i++) {
            try {
                const user = JSON.parse(localStorage.getItem(localStorage.key(i)));
                if (user && user.email && user.email.toLowerCase() === email.toLowerCase()) {
                    return showError(f.email, "Email is already registered. Please use a different email.");
                }
            } catch (e) {
                // Not a user object, skip it
            }
        }
        return true;
    };

    // Stop submission at the first validation failure.
    if (
        !checkEmailFormat() ||
        !checkAddressFormat() ||
        !checkPasswordMatch() ||
        !checkPasswordStrength() ||
        !checkUsernameAvailability() ||
        !checkPhoneFormat() ||
        !checkEmailAvailability()
    ) {
        return;
    }

    // Save the account under its username.
    const newUser = { username, password, address, email, phonenumber, score: 0, maxUnlockedLevel: 1 };
    localStorage.setItem(username, JSON.stringify(newUser));

    // Send the new user to the login page.
    window.location.href = "login.html";
});

// Clear validation messages when the user edits the form.
document.querySelectorAll("#registration-form input").forEach(input => {
    input.addEventListener("input", () => input.setCustomValidity(""));
});