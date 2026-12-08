// Select menu button
const menuButton = document.querySelector<HTMLButtonElement>(
    "#menu-toggle"
);

// Select navigation element
const navElement = document.querySelector<HTMLElement>(
    "#main-navigation"
);

// Check whether elements exist
if (menuButton && navElement) {

    // Open and close menu
    menuButton.addEventListener("click", () => {

        navElement.classList.toggle("active");

        const isOpen = navElement.classList.contains("active");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after clicking a link
    const navLinks = navElement.querySelectorAll<HTMLAnchorElement>("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navElement.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}
// Newsletter Form

const newsletterForm =
    document.querySelector<HTMLFormElement>("#newsletter-form");

const emailInput =
    document.querySelector<HTMLInputElement>("#email");

const formMessage =
    document.querySelector<HTMLParagraphElement>("#form-message");

if (newsletterForm && emailInput && formMessage) {

    newsletterForm.addEventListener("submit", (event: SubmitEvent) => {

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