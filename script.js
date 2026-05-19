// Step 1: Get the elements that need JavaScript behavior
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const typingText = document.getElementById("typingText");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");


// Step 2: Open and close the mobile navigation menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});


// Step 3: Switch between light and dark mode
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});


// Step 4: Create the typing effect in the hero section
const phrases = [
    "Building secure digital systems.",
    "Creating clean web experiences.",
    "Exploring cybersecurity and AI.",
    "Turning ideas into real projects."
];

let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (deleting) {
        typingText.textContent = currentPhrase.substring(0, letterIndex - 1);
        letterIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, letterIndex + 1);
        letterIndex++;
    }

    if (!deleting && letterIndex === currentPhrase.length) {
        deleting = true;
        setTimeout(typeEffect, 1300);
        return;
    }

    if (deleting && letterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    const speed = deleting ? 35 : 75;
    setTimeout(typeEffect, speed);
}

typeEffect();


// Step 5: Reveal sections when they enter the screen
const revealItems = document.querySelectorAll(".reveal");

function revealOnScroll() {
    for (let i = 0; i < revealItems.length; i++) {
        const itemTop = revealItems[i].getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (itemTop < screenHeight - 100) {
            revealItems[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Step 6: Validate the contact form before accepting input
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.style.color = "tomato";
        return;
    }

    if (!email.includes("@")) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.style.color = "tomato";
        return;
    }

    formStatus.textContent = "Message checked successfully.";
    formStatus.style.color = "green";

    contactForm.reset();
});