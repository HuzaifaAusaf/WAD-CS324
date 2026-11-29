
document.addEventListener("DOMContentLoaded", function () {

    // 1. Get form and input elements

    const form = document.getElementById("evForm");

    const nameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const budgetInput = document.getElementById("budget");
    const evTypeInput = document.getElementById("evType");
    const cityInput = document.getElementById("city");
    const termsInput = document.getElementById("terms");

    const successMessage = document.getElementById("successMessage");


    // 2. Regular Expressions

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phonePattern = /^03[0-9]{9}$/;


    // 3. Display error message

    function showError(input, errorId, message) {

        const errorElement = document.getElementById(errorId);

        if (input) {
            input.classList.add("invalid");
            input.classList.remove("valid");
        }

        errorElement.textContent = message;
    }

    // 4. Display successful validation

    function showSuccess(input, errorId) {

        const errorElement = document.getElementById(errorId);

        if (input) {
            input.classList.remove("invalid");
            input.classList.add("valid");
        }

        errorElement.textContent = "";
    }


    // 5. Validate Full Name

    function validateName() {

        const name = nameInput.value.trim();

        if (name === "") {
            showError(nameInput, "nameError", "Full name is required.");
            return false;
        }

        if (!/^[A-Za-z ]+$/.test(name)) {
            showError(nameInput, "nameError", "Name should contain only letters and spaces.");
            return false;
        }

        showSuccess(nameInput, "nameError");
        return true;
    }

    // 6. Validate Email

    function validateEmail() {

        const email = emailInput.value.trim();

        if (email === "") {
            showError(emailInput, "emailError", "Email address is required.");
            return false;
        }

        if (!emailPattern.test(email)) {
            showError(emailInput, "emailError", "Please enter a valid email address.");
            return false;
        }

        showSuccess(emailInput, "emailError");
        return true;
    }


    // 7. Validate Phone Number

    function validatePhone() {

        const phone = phoneInput.value.trim();

        if (phone === "") {
            showError(phoneInput, "phoneError", "Phone number is required.");
            return false;
        }

        if (!phonePattern.test(phone)) {
            showError(phoneInput, "phoneError", "Enter a valid 11-digit number starting with 03.");
            return false;
        }

        showSuccess(phoneInput, "phoneError");
        return true;
    }


    // 8. Validate Budget

    function validateBudget() {

        const budget = budgetInput.value;

        if (budget.trim() === "") {
            showError(budgetInput, "budgetError", "Please enter your budget.");
            return false;
        }

        const budgetNumber = Number(budget);

        if (!Number.isFinite(budgetNumber)) {
            showError(budgetInput, "budgetError", "Please enter a valid number.");
            return false;
        }

        if (budgetNumber < 100000 || budgetNumber > 50000000) {
            showError(
                budgetInput,
                "budgetError",
                "Budget must be between PKR 100,000 and 50,000,000."
            );
            return false;
        }

        showSuccess(budgetInput, "budgetError");
        return true;
    }


    // 9. Validate EV Type

    function validateEVType() {

        if (evTypeInput.value === "") {
            showError(evTypeInput, "evTypeError", "Please select an EV type.");
            return false;
        }

        showSuccess(evTypeInput, "evTypeError");
        return true;
    }


    // 10. Validate Charging Availability

    function validateCharging() {

        const selectedCharging = document.querySelector(
            'input[name="charging"]:checked'
        );

        const errorElement = document.getElementById("chargingError");

        if (selectedCharging === null) {
            errorElement.textContent = "Please select a charging option.";
            return false;
        }

        errorElement.textContent = "";
        return true;
    }


    // 11. Validate City

    function validateCity() {

        if (cityInput.value === "") {
            showError(cityInput, "cityError", "Please select your city.");
            return false;
        }

        showSuccess(cityInput, "cityError");
        return true;
    }


    // 12. Validate Terms Checkbox

    function validateTerms() {

        const errorElement = document.getElementById("termsError");

        if (!termsInput.checked) {
            errorElement.textContent = "Please confirm your information.";
            return false;
        }

        errorElement.textContent = "";
        return true;
    }


    // 13. Focus Events

    const allInputs = form.querySelectorAll("input, select");

    allInputs.forEach(function (input) {

        input.addEventListener("focus", function () {

            input.classList.add("focused");

        });

        input.addEventListener("blur", function () {

            input.classList.remove("focused");

        });

    });


    // 14. Blur Events: Validate when user leaves a field

    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    phoneInput.addEventListener("blur", validatePhone);
    budgetInput.addEventListener("blur", validateBudget);


    // 15. Change Events: Validate selected options

    evTypeInput.addEventListener("change", validateEVType);
    cityInput.addEventListener("change", validateCity);

    const chargingOptions = document.querySelectorAll(
        'input[name="charging"]'
    );

    chargingOptions.forEach(function (option) {

        option.addEventListener("change", validateCharging);

    });

    termsInput.addEventListener("change", validateTerms);


    // 16. Form Submit Event

    form.addEventListener("submit", function (e) {

        // Stop automatic form submission
        e.preventDefault();

        successMessage.textContent = "";

        // Validate all fields
        const nameValid = validateName();
        const emailValid = validateEmail();
        const phoneValid = validatePhone();
        const budgetValid = validateBudget();
        const evTypeValid = validateEVType();
        const chargingValid = validateCharging();
        const cityValid = validateCity();
        const termsValid = validateTerms();

        // Check whether all validations passed
        if (
            nameValid &&
            emailValid &&
            phoneValid &&
            budgetValid &&
            evTypeValid &&
            chargingValid &&
            cityValid &&
            termsValid
        ) {

            alert("Your EV inquiry form has been submitted successfully!");

            successMessage.textContent =
                "Thank you! Your information has been validated successfully.";

            form.reset();

            // Remove previous validation styles
            allInputs.forEach(function (input) {
                input.classList.remove("valid");
                input.classList.remove("invalid");
                input.classList.remove("focused");
            });

        } else {

            alert("Please correct the errors in the form before submitting.");

        }

    });

});
