/* ======================
   NAVBAR
====================== */

const navbarToggle = document.getElementById("navbar-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = navMenu.querySelectorAll("a");

// OPEN / CLOSE MENU
navbarToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("active");

    navbarToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        navbarToggle.setAttribute("aria-expanded", "false");
    });
});

// ======================
// COURSE MORE INFORMATION
// ======================

const moreInfoButtons = document.querySelectorAll(".more-info-btn");

moreInfoButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const courseCard = button.closest(".course-card");
        const courseDetails = courseCard.querySelector(".course-details");

        // TOGGLE DETAILS
        const isOpen = courseDetails.classList.toggle("is-open");

        // UPDATE BUTTON TEXT
        button.textContent = isOpen
            ? "Show Less"
            : "More Information";

        // UPDATE ACCESSIBILITY
        button.setAttribute("aria-expanded", isOpen);

    });

});