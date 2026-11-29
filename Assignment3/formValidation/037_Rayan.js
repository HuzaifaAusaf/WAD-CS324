
// Get Form
const form = document.getElementById("inquiryForm");

// Get Form Message
const formMessage = document.getElementById("formMessage");


// Get All Input Fields
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const budget = document.getElementById("budget");
const evType = document.getElementById("evType");
const city = document.getElementById("city");


// Get Radio Buttons
const chargingOptions = document.getElementsByName("charging");


// Regular Expressions
const namePattern = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^03[0-9]{9}$/;


// All Fields in Array
const fields = [
    name, email, phone, age, budget, evType, city
];


// Show Error Function
function showError(field, errorId, message) {

    field.classList.add("error");
    field.classList.remove("valid");

    document.getElementById(errorId).textContent = message;

}


// Clear Error Function
function clearError(field, errorId) {

    field.classList.remove("error");
    field.classList.add("valid");

    document.getElementById(errorId).textContent = "";

}


// Validation Function
function validateField(field) {

    let value = field.value.trim();

    let valid = true;

    let errorId = field.id + "Error";


    // Full Name Validation
    if (field.id === "name") {

        if (value === "") {

            showError(field, errorId, "Full name is required.");
            valid = false;

        }
        else if (!namePattern.test(value)) {

            showError(field, errorId,
                "Name should contain only letters and spaces.");

            valid = false;

        }

    }


    // Email Validation
    else if (field.id === "email") {

        if (value === "") {

            showError(field, errorId, "Email address is required.");
            valid = false;

        }
        else if (!emailPattern.test(value)) {

            showError(field, errorId, "Enter a valid email address.");
            valid = false;

        }

    }


    // Phone Validation
    else if (field.id === "phone") {

        if (value === "") {

            showError(field, errorId, "Phone number is required.");
            valid = false;

        }
        else if (!phonePattern.test(value)) {

            showError(field, errorId,
                "Enter a valid phone number (03XXXXXXXXX).");

            valid = false;

        }

    }


    // Age Validation
    else if (field.id === "age") {

        let number = Number(value);

        if (value === "") {

            showError(field, errorId, "Age is required.");
            valid = false;

        }
        else if (!Number.isFinite(number) ||
            !Number.isInteger(number) ||
            number < 18 || number > 100) {

            showError(field, errorId,
                "Age must be between 18 and 100.");

            valid = false;

        }

    }


    // Budget Validation
    else if (field.id === "budget") {

        let number = Number(value);

        if (value === "") {

            showError(field, errorId, "EV budget is required.");
            valid = false;

        }
        else if (!Number.isFinite(number)) {

            showError(field, errorId, "Please enter a valid budget.");
            valid = false;

        }
        else if (number < 2000000) {

            showError(field, errorId,
                "Minimum EV budget must be PKR 2,000,000.");

            valid = false;

        }

    }


    // EV Type Validation
    else if (field.id === "evType") {

        if (value === "") {

            showError(field, errorId, "Please select an EV type.");
            valid = false;

        }

    }


    // City Validation
    else if (field.id === "city") {

        if (value === "") {

            showError(field, errorId, "Please select your city.");
            valid = false;

        }

    }


    // Clear Error if Field is Valid
    if (valid) {

        clearError(field, errorId);

    }

    return valid;

}


// Validate Home Charging
function validateCharging() {

    let chargingSelected = false;

    chargingOptions.forEach(function(option) {

        if (option.checked) {

            chargingSelected = true;

        }

    });


    if (!chargingSelected) {

        document.getElementById("chargingError").textContent =
            "Please select home charging availability.";

        return false;

    }

    document.getElementById("chargingError").textContent = "";

    return true;

}


// Focus, Blur and Input Events
fields.forEach(function(field) {

    field.addEventListener("focus", function() {

        field.style.backgroundColor = "#f0faf6";

    });


    field.addEventListener("blur", function() {

        field.style.backgroundColor = "white";

        validateField(field);

    });


    field.addEventListener("input", function() {

        validateField(field);

    });


    field.addEventListener("change", function() {

        validateField(field);

    });

});


// Radio Button Change Event
chargingOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        validateCharging();

    });

});


// Submit Event
form.addEventListener("submit", function(e) {

    // Prevent Default Form Submission
    e.preventDefault();


    // Clear Previous Message
    formMessage.textContent = "";
    formMessage.className = "";


    let formValid = true;

    let firstInvalidField = null;


    // Validate All Fields
    fields.forEach(function(field) {

        if (!validateField(field)) {

            formValid = false;

            if (firstInvalidField === null) {

                firstInvalidField = field;

            }

        }

    });


    // Validate Home Charging
    if (!validateCharging()) {

        formValid = false;

        if (firstInvalidField === null) {

            firstInvalidField = chargingOptions[0];

        }

    }


    // If All Fields Are Valid
    if (formValid) {

        formMessage.textContent =
            "Your EV inquiry has been submitted successfully!";

        formMessage.className = "success-message";


        // Reset Form
        form.reset();


        // Remove Previous Validation Classes
        fields.forEach(function(field) {

            field.classList.remove("error");
            field.classList.remove("valid");

            field.style.backgroundColor = "white";

        });

        document.getElementById("chargingError").textContent = "";

    }


    // If Any Field Is Invalid
    else {

        formMessage.textContent =
            "Please correct all errors before submitting!";

        formMessage.className = "error-message";


        // Focus First Invalid Field
        if (firstInvalidField !== null) {

            firstInvalidField.focus();

        }

    }

});
