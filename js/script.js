
// ========================================
// INITIAL SETUP
// ========================================

document.body.classList.add("js-enabled");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const typingText = document.getElementById("typingText");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// ========================================
// MOBILE NAVIGATION
// ========================================

function closeMenu() {
    if (!menuBtn || !navLinks) return;

    navLinks.classList.remove("show");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
}

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("show")
        ) {
            closeMenu();
            menuBtn.focus();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeMenu();
        }

    });

}


// ========================================
// DARK & LIGHT MODE
// ========================================

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark", isDark);

    if (themeToggle) {

        themeToggle.textContent = isDark ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );

    }

}

let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
    console.warn("Theme preference is unavailable.");
}

applyTheme(savedTheme);

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const newTheme = document.body.classList.contains("dark")
            ? "light"
            : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("portfolio-theme", newTheme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }

    });

}


// ========================================
// TYPING ANIMATION
// ========================================

const phrases = [
    "Curious by nature. A builder by choice.",
    "Exploring cybersecurity and AI.",
    "Learning without boundaries.",
    "Turning curiosity into real projects.",
    "Always a work in progress."
];

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
let typingTimer;

function typeText() {

    if (!typingText || reducedMotion.matches) return;

    const phrase = phrases[phraseIndex];

    typingText.textContent = phrase.substring(
        0,
        characterIndex
    );

    let delay = deleting ? 25 : 55;

    if (!deleting && characterIndex === phrase.length) {

        deleting = true;
        delay = 2200;

    } else if (deleting && characterIndex === 0) {

        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;

    } else {

        characterIndex += deleting ? -1 : 1;

    }

    typingTimer = setTimeout(typeText, delay);

}

function startTyping() {

    clearTimeout(typingTimer);

    if (!typingText) return;

    if (reducedMotion.matches) {

        typingText.textContent = phrases[0];
        return;

    }

    phraseIndex = 0;
    characterIndex = 0;
    deleting = false;

    typeText();

}

startTyping();

reducedMotion.addEventListener("change", startTyping);


// ========================================
// SCROLL ANIMATIONS
// ========================================

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const sections = document.querySelectorAll(
        ".section"
    );

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.05
        }
    );

    sections.forEach(section => {

        section.classList.add("reveal");
        observer.observe(section);

    });

}


// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ========================================
// ANIMATED ACHIEVEMENT COUNTERS
// ========================================

const counters = document.querySelectorAll(".counter");
const counterSection = document.querySelector(".stats");

function animateCounter(counter) {

    const target = Number(counter.dataset.target);
    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / duration, 1);

        // Gradually slow down towards the final number
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.round(
            target * easedProgress
        );

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }

    }

    requestAnimationFrame(updateCounter);

}

if (
    counterSection &&
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    counters.forEach(counter => {
        counter.textContent = "0";
    });

    const counterObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    counters.forEach(animateCounter);

                    counterObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.3
        }
    );

    counterObserver.observe(counterSection);

}
// ========================================
// NAVIGATION DROPDOWN BEHAVIOUR
// ========================================

(() => {
    const dropdowns = document.querySelectorAll(
        ".nav-dropdown details"
    );

    dropdowns.forEach(dropdown => {
        const summary = dropdown.querySelector("summary");

        summary.addEventListener("click", () => {
            dropdowns.forEach(other => {
                if (other !== dropdown) {
                    other.open = false;
                }
            });
        });
    });

    // Close when clicking outside
    document.addEventListener("click", event => {
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(event.target)) {
                dropdown.open = false;
            }
        });
    });

    // Close when pressing Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            dropdowns.forEach(dropdown => {
                if (dropdown.open) {
                    dropdown.open = false;
                    dropdown.querySelector("summary").focus();
                }
            });
        }
    });

    // Close when selecting a menu item
    document.querySelectorAll(".dropdown-menu a")
        .forEach(link => {
            link.addEventListener("click", () => {
                dropdowns.forEach(dropdown => {
                    dropdown.open = false;
                });
            });
        });
})();
