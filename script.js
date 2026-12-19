
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Mobile navigation
menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// Scroll reveal animation
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// Typing animation
const typedElement = document.querySelector("#typed-text");

const phrases = [
  "modern web applications",
  "responsive user interfaces",
  "database-driven products",
  "full stack solutions"
];

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typedElement) return;

  const phrase = phrases[phraseIndex];
  typedElement.textContent = phrase.slice(0, characterIndex);

  if (!deleting && characterIndex < phrase.length) {
    characterIndex++;
    setTimeout(typeLoop, 65);
  } else if (deleting && characterIndex > 0) {
    characterIndex--;
    setTimeout(typeLoop, 30);
  } else {
    deleting = !deleting;

    if (!deleting) {
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeLoop, deleting ? 1300 : 300);
  }
}

typeLoop();

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
