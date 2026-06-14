// =============================
// TYPING EFFECT
// =============================

const typingText = document.getElementById("typing-text");

const texts = [
    "AI & Data Science Student",
    "Future Data Scientist",
    "Machine Learning Enthusiast",
    "AI Engineer",
    "Tech Explorer"
];

let currentIndex = 0;

function changeText() {

    typingText.style.opacity = "0";

    setTimeout(() => {

        typingText.textContent = texts[currentIndex];

        typingText.style.opacity = "1";

        currentIndex++;

        if (currentIndex >= texts.length) {
            currentIndex = 0;
        }

    }, 400);
}

setInterval(changeText, 2500);

// =============================
// PROFILE MUSIC
// PLAYS ONLY ONCE
// =============================

const profileImage = document.querySelector(".profile-image");

const audio = document.getElementById("profileMusic");

let playedOnce = false;

profileImage.addEventListener("click", () => {

    if (!playedOnce) {

        audio.volume = 0.45; // Normal clear volume

        audio.play()
            .then(() => {
                playedOnce = true;
            })
            .catch(error => {
                console.log("Audio blocked by browser:", error);
            });
    }

});

// =============================
// SCROLL REVEAL
// =============================

const fadeElements = document.querySelectorAll(".fade");

function revealOnScroll() {

    fadeElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        const visiblePoint = window.innerHeight - 100;

        if (elementTop < visiblePoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// =============================
// ACTIVE NAVIGATION LINK
// =============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        const href = link.getAttribute("href");

        if (href === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

});

// =============================
// SCROLL TO TOP BUTTON
// =============================

const scrollButton = document.createElement("button");

scrollButton.classList.add("scroll-top");

scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';

document.body.appendChild(scrollButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollButton.classList.add("show");

    } else {

        scrollButton.classList.remove("show");

    }

});

scrollButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =============================
// SMOOTH CARD EFFECTS
// =============================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "0.3s";

    });

});

// =============================
// PAGE LOAD ANIMATION
// =============================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 0.8s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// =============================
// SMOOTH NAVIGATION
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// =============================
// CONSOLE MESSAGE
// =============================

console.log("🚀 Sai Sruthi Portfolio Loaded Successfully");