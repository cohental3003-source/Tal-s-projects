// ── Navbar scroll shadow ────────────────────────────────
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ── Mobile menu toggle ──────────────────────────────────
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

// ── Contact form handling ───────────────────────────────
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.classList.add("visible");
  contactForm.reset();

  setTimeout(() => {
    formSuccess.classList.remove("visible");
  }, 4000);
});

// ── Scroll-triggered fade-in animations ─────────────────
const animatedElements = document.querySelectorAll(
  ".skill-card, .project-card, .about-content, .contact-form"
);

animatedElements.forEach((el) => el.classList.add("fade-in"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

animatedElements.forEach((el) => observer.observe(el));
