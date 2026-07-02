/* ---------- Typing animation ---------- */
const texts = [
    "Web Developer",
    "Java Developer"
];

let typeIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const current = texts[typeIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    const typingEl = document.getElementById("typing");
    if (typingEl) {
        typingEl.textContent = current.substring(0, charIndex);
    }

    let delay = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1200;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typeIndex = (typeIndex + 1) % texts.length;
        delay = 300;
    }

    setTimeout(type, delay);
}

/* ---------- Navbar scroll state + scrollspy ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");
const backToTop = document.getElementById("backToTop");

function onScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
        navbar.classList.toggle("scrolled", scrollY > 40);
    }

    if (backToTop) {
        backToTop.classList.toggle("visible", scrollY > 500);
    }

    let currentSection = "";
    sections.forEach((section) => {
        const top = section.offsetTop - 120;
        if (scrollY >= top) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
}

window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById("navToggle");
const navList = document.querySelector("nav ul");

if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
        navList.classList.toggle("open");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navList.classList.remove("open");
        });
    });
}

/* ---------- Back to top ---------- */
if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("is-visible");
                }, i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ---------- Count-up stats ---------- */
const statEls = document.querySelectorAll(".stat-num");

function animateCount(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    const isDecimal = el.getAttribute("data-decimal") === "true";
    const duration = 1400;
    const start = performance.now();

    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;

        el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = isDecimal ? target.toFixed(1) : target;
        }
    }

    requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);

statEls.forEach((el) => statObserver.observe(el));

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
    type();
    onScroll();
});
