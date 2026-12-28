
// ==============================
// UPCOMING EVENT FILTERING
// ==============================

const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        eventCards.forEach(function (card) {

            const audience = card.dataset.audience;

            if (selectedFilter === "all" || selectedFilter === audience) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});

// ==============================
// ASYNC/AWAIT BOOK RECOMMENDATION
// ==============================

const recommendButton = document.getElementById("recommend-btn");
const recommendationResult = document.getElementById("recommendation-result");

const books = [
    "The Midnight Garden — $18.99",
    "Notes from the Lake — $21.50",
    "Tiny Space, Big Ideas — $24.00",
    "The Young Explorer's Atlas — $16.75"
];

// Helper function that returns a Promise
function wait(ms) {
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}

// Async function that recommends a book
async function showRecommendation() {

    recommendButton.disabled = true;

    recommendationResult.textContent =
        "Choosing a book for you...";

    await wait(1200);

    const randomIndex = Math.floor(Math.random() * books.length);

    recommendationResult.textContent =
        "We recommend: " + books[randomIndex];

    recommendButton.disabled = false;
}

// Book recommendation event handler
recommendButton.addEventListener("click", showRecommendation);

// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const customerName = document.getElementById("name").value;

    formStatus.textContent =
        "Thank you, " + customerName +
        "! Your message has been submitted successfully (demo).";

    contactForm.reset();

});

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close the mobile menu after selecting a link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
