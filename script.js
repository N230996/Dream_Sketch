document.addEventListener("DOMContentLoaded", function () {

    

    const cartButtons = document.querySelectorAll(".add-cart");
    const cartCount = document.getElementById("cart-count");

    let cart = [];

    cartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const productName = button.dataset.product;

            cart.push(productName);

            cartCount.textContent = cart.length;

            button.textContent = "Added ✓";

            alert(productName + " added to your cart!");

        });

    });

   

    const searchInput = document.getElementById("product-search");

    const products = document.querySelectorAll(".product-card");

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();

        products.forEach(function (product) {

            const productName = product.textContent.toLowerCase();

            if (productName.includes(searchValue)) {

                product.classList.remove("hidden");

            } else {

                product.classList.add("hidden");

            }

        });

    });

    

    const themeButton = document.getElementById("theme-toggle");

    themeButton.textContent = "☾";

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeButton.textContent = "☀";
            themeButton.setAttribute("aria-label", "Switch to light mode");

        } else {

            themeButton.textContent = "☾";
            themeButton.setAttribute("aria-label", "Switch to dark mode");

        }

    });

    

    const music = document.getElementById("backgroundMusic");

    const musicButton = document.getElementById("musicButton");

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play().then(function () {

                musicButton.textContent = "Turn Music Off";

            }).catch(function () {

                alert("Unable to play music. Please check your audio file.");

            });

        } else {

            music.pause();

            musicButton.textContent = "Turn Music On";

        }

    });

    music.addEventListener("pause", function () {
        musicButton.textContent = "Turn Music On";
    });

    music.addEventListener("play", function () {
        musicButton.textContent = "Turn Music Off";
    });

    

    const enquiryForm = document.getElementById("enquiry-form");

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();

        const email = document.getElementById("customer-email").value.trim();

        const message = document.getElementById("customer-message").value.trim();

        const nameError = document.getElementById("name-error");

        const emailError = document.getElementById("email-error");

        const messageError = document.getElementById("message-error");

        const successMessage = document.getElementById("form-success");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        successMessage.textContent = "";

        let valid = true;

        if (name === "") {

            nameError.textContent = "Please enter your name.";

            valid = false;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            emailError.textContent = "Please enter a valid email address.";

            valid = false;

        }

        if (message.length < 5) {

            messageError.textContent = "Message must contain at least 5 characters.";

            valid = false;

        }

        if (valid) {

            successMessage.textContent =
                "Thank you, " + name + "! Your enquiry is ready.";

            enquiryForm.reset();

        }

    });


    const personaliseButton = document.getElementById("personalise-button");

    const personalMessage = document.getElementById("personal-message");

    personaliseButton.addEventListener("click", function () {

        const messages = [

            "Keep dreaming and creating something beautiful!",

            "Every artist starts with a blank page. Keep going!",

            "Your imagination has no limits. Dream to Life!",

            "Today is a perfect day to create something amazing!"

        ];

        const randomIndex = Math.floor(Math.random() * messages.length);

        personalMessage.textContent = messages[randomIndex];

    });


    const currentYear = document.getElementById("current-year");

    currentYear.textContent = new Date().getFullYear();

});