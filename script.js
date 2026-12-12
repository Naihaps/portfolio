
/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


/* =====================================
   CLOSE MENU AFTER CLICK
===================================== */

document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        if (navLinks && menuToggle) {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        }
    });
});


/* =====================================
   SMOOTH SCROLL
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =====================================
   NAVBAR SCROLL EFFECT
===================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 30);
    }
});


/* =====================================
   TYPING ANIMATION
===================================== */

const typingText = document.getElementById("typing-text");

const words = [
    "Web Development",
    "Programming",
    "Technology",
    "Problem Solving"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let delay = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        delay = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
    }

    setTimeout(typeEffect, delay);
}

if (typingText) {
    typeEffect();
}


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


/* =====================================
   ACTIVE NAVIGATION LINK - IMPROVED
===================================== */

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
    let currentSection = "home";

    // Detect when user reaches the bottom of the page
    const pageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (pageBottom && sections.length > 0) {
        currentSection = sections[sections.length - 1].id;
    } else {
        sections.forEach(function (section) {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= 160) {
                currentSection = section.id;
            }
        });
    }

    navigationLinks.forEach(function (link) {
        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);


/* =====================================
   BACK TO TOP BUTTON
===================================== */

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 400);
    }
});

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =====================================
   CURRENT YEAR
===================================== */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// COPY EMAIL FUNCTION

async function copyEmail() {

    const email = "naihaps@gmail.com";
    const button = document.getElementById("copy-email-btn");
    const status = document.getElementById("copy-status");

    try {
        await navigator.clipboard.writeText(email);

        button.textContent = "Copied!";
        status.textContent = "Email copied successfully!";

    } catch (error) {
        button.textContent = "Copy failed";
        status.textContent = "Please copy the email manually.";
    }

    setTimeout(() => {
        button.textContent = "Copy Email";
    }, 2000);
}
