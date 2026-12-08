"use strict";
// Select menu button
const menuButton = document.querySelector("#menu-toggle");
// Select navigation element
const navElement = document.querySelector("#main-navigation");
// Check whether elements exist
if (menuButton && navElement) {
    // Open and close menu
    menuButton.addEventListener("click", () => {
        navElement.classList.toggle("active");
        const isOpen = navElement.classList.contains("active");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
    // Close menu after clicking a link
    const navLinks = navElement.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navElement.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        });
    });
}
// Newsletter Form
const newsletterForm = document.querySelector("#newsletter-form");
const emailInput = document.querySelector("#email");
const formMessage = document.querySelector("#form-message");
if (newsletterForm && emailInput && formMessage) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = emailInput.value.trim();
        if (email === "") {
            formMessage.textContent = "Please enter your email address.";
            return;
        }
        if (!emailInput.validity.valid) {
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }
        formMessage.textContent = "Thank you for subscribing!";
        newsletterForm.reset();
    });
}
