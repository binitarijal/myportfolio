// ================================
// Typing Effect
// ================================

const phrases = [
    "Full-Stack Developer",
    "Tech Enthusiast",
    "Problem Solver",
    "Gaming Lover",
    "Travel Explorer"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    const typedElement = document.getElementById("typed-text");

    if (!isDeleting) {
        // Add characters
        typedElement.textContent = currentPhrase.substring(
            0,
            charIndex + 1
        );

        charIndex++;

        // When the complete phrase is typed
        if (charIndex === currentPhrase.length) {
            isDeleting = true;

            // Wait before deleting
            setTimeout(typeEffect, 2000);
            return;
        }
    } else {
        // Delete characters
        typedElement.textContent = currentPhrase.substring(
            0,
            charIndex - 1
        );

        charIndex--;

        // When the phrase is completely deleted
        if (charIndex === 0) {
            isDeleting = false;

            // Move to the next phrase
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
    }

    // Typing speed / deleting speed
    setTimeout(
        typeEffect,
        isDeleting ? 50 : 100
    );
}


// ================================
// Contact Form Submit Handler
// ================================

function handleSubmit() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Check if fields are empty
    if (!name || !email || !message) {
        alert("Please fill in all fields!");
        return;
    }

    // Success message
    alert(
        `Thanks ${name}! I'll get back to you at ${email} soon! 🚀`
    );

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}


// ================================
// Start Typing Effect
// ================================

typeEffect();


// ================================
// Smooth Scrolling Navigation
// ================================

document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });