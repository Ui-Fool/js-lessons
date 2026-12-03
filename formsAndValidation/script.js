
// =====================================
// 1. Selecting elements
// =====================================

let form = document.querySelector("#signupForm");

let username = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirmPassword = document.querySelector("#confirmPassword");

let usernameError = document.querySelector("#usernameError");
let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");
let confirmPasswordError = document.querySelector("#confirmPasswordError");

let result = document.querySelector("#result");


// =====================================
// 2. Form submission
// =====================================

form.addEventListener("submit", function (event) {

    // Prevent the default form submission
    event.preventDefault();

    // Reset previous errors
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

    result.textContent = "";

    let isValid = true;


    // =====================================
    // 3. Username validation
    // =====================================

    if (username.value.trim() === "") {

        usernameError.textContent = "Username is required";
        isValid = false;

    } else if (username.value.trim().length < 3) {

        usernameError.textContent = "Username must be at least 3 characters";
        isValid = false;

    }


    // =====================================
    // 4. Email validation
    // =====================================

    if (email.value.trim() === "") {

        emailError.textContent = "Email is required";
        isValid = false;

    } else if (!email.checkValidity()) {

        emailError.textContent = "Enter a valid email address";
        isValid = false;

    }


    // =====================================
    // 5. Password validation
    // =====================================

    if (password.value === "") {

        passwordError.textContent = "Password is required";
        isValid = false;

    } else if (password.value.length < 8) {

        passwordError.textContent = "Password must be at least 8 characters";
        isValid = false;

    }


    // =====================================
    // 6. Confirm password validation
    // =====================================

    if (confirmPassword.value === "") {

        confirmPasswordError.textContent = "Please confirm your password";
        isValid = false;

    } else if (confirmPassword.value !== password.value) {

        confirmPasswordError.textContent = "Passwords do not match";
        isValid = false;

    }


    // =====================================
    // 7. Final validation
    // =====================================

    if (isValid) {

        result.textContent = "Form submitted successfully!";

        console.log({
            username: username.value.trim(),
            email: email.value.trim()
        });

        form.reset();

    }

});


// =====================================
// 8. Clearing errors while typing
// =====================================

username.addEventListener("input", function () {
    usernameError.textContent = "";
});

email.addEventListener("input", function () {
    emailError.textContent = "";
});

password.addEventListener("input", function () {
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
});

confirmPassword.addEventListener("input", function () {
    confirmPasswordError.textContent = "";
});
