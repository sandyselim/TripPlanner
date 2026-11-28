
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // DOM Elements
    // =========================

    const contactForm = document.getElementById("contactForm");

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("contactSuccess");


    // =========================
    // Validation Functions
    // =========================

    function validateName() {

        const name = nameInput.value.trim();

        if (name === "") {
            nameError.textContent = "Name is required.";
            return false;
        }

        if (name.length < 2) {
            nameError.textContent =
                "Name must contain at least 2 characters.";
            return false;
        }

        nameError.textContent = "";
        return true;
    }


    function validateEmail() {

        const email = emailInput.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            emailError.textContent = "Email is required.";
            return false;
        }

        if (!emailPattern.test(email)) {
            emailError.textContent =
                "Please enter a valid email address.";
            return false;
        }

        emailError.textContent = "";
        return true;
    }


    function validateSubject() {

        const subject = subjectInput.value.trim();

        if (subject === "") {
            subjectError.textContent = "Subject is required.";
            return false;
        }

        if (subject.length < 3) {
            subjectError.textContent =
                "Subject must contain at least 3 characters.";
            return false;
        }

        subjectError.textContent = "";
        return true;
    }


    function validateMessage() {

        const message = messageInput.value.trim();

        if (message === "") {
            messageError.textContent = "Message is required.";
            return false;
        }

        if (message.length < 10) {
            messageError.textContent =
                "Message must contain at least 10 characters.";
            return false;
        }

        messageError.textContent = "";
        return true;
    }


    // =========================
    // Live Validation
    // =========================

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    subjectInput.addEventListener("input", validateSubject);
    messageInput.addEventListener("input", validateMessage);


    // =========================
    // Form Submission
    // =========================

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        successMessage.hidden = true;

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        const isFormValid =
            isNameValid &&
            isEmailValid &&
            isSubjectValid &&
            isMessageValid;

        if (!isFormValid) {

            const firstInvalidInput = contactForm.querySelector(
                ".invalid"
            );

            if (firstInvalidInput) {
                firstInvalidInput.focus();
            }

            return;
        }


        // Create Message Object

        const contactData = {

            id: Date.now(),

            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: subjectInput.value.trim(),
            message: messageInput.value.trim(),

            submittedAt: new Date().toISOString()
        };


        // Save Messages in Local Storage

        try {

            let savedMessages = [];

            const existingMessages = localStorage.getItem(
                "tripPlannerMessages"
            );

            if (existingMessages) {

                try {
                    savedMessages = JSON.parse(existingMessages);

                    if (!Array.isArray(savedMessages)) {
                        savedMessages = [];
                    }

                } catch (error) {
                    savedMessages = [];
                }
            }

            savedMessages.push(contactData);

            localStorage.setItem(
                "tripPlannerMessages",
                JSON.stringify(savedMessages)
            );


            // Display Success Message

            successMessage.hidden = false;

            contactForm.reset();

            nameError.textContent = "";
            emailError.textContent = "";
            subjectError.textContent = "";
            messageError.textContent = "";

            successMessage.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });


        } catch (error) {

            alert(
                "Unable to save your message. Please try again."
            );

        }

    });


});
