/* =========================================================
   script.js
   Professional Portfolio Enhancements (Vanilla JavaScript)
   Features:
   1) Smooth scrolling with sticky nav offset
   2) Scroll spy (active nav link highlighting)
   3) Scroll reveal animations (IntersectionObserver)
   4) Contact form validation (front-end only)
   5) Back-to-top button behavior
   ========================================================= */

"use strict";

/* ---------------------------
   Helper utilities
---------------------------- */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

const getNavHeight = () => {
  const nav = $(".nav");
  return nav ? nav.offsetHeight : 0;
};

/* ---------------------------
   1) Smooth scrolling (with nav offset)
---------------------------- */
(() => {
  const links = $$('a[href^="#"]');
  if (!links.length) return;

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = $(hash);
      if (!target) return;

      e.preventDefault();

      const navOffset = getNavHeight();
      const y = target.getBoundingClientRect().top + window.pageYOffset - navOffset - 12;

      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });
})();

/* ---------------------------
   2) Scroll spy (active nav link)
   Needs CSS:
   .nav_links a.active { color: #601cfc; }
---------------------------- */
(() => {
  const navLinks = $$('.nav_links a[href^="#"]');
  if (!navLinks.length) return;

  const sections = navLinks
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length) return;

  const setActiveLink = () => {
    const navOffset = getNavHeight();
    const scrollPos = window.scrollY + navOffset + 90;

    let currentIndex = 0;
    sections.forEach((section, i) => {
      if (section.offsetTop <= scrollPos) currentIndex = i;
    });

    navLinks.forEach((a) => a.classList.remove("active"));
    if (navLinks[currentIndex]) navLinks[currentIndex].classList.add("active");
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  window.addEventListener("load", setActiveLink);
  window.addEventListener("resize", setActiveLink);
})();

/* ---------------------------
   3) Scroll reveal animations
   Needs CSS:
   .reveal { opacity:0; transform:translateY(18px); transition: ... }
   .reveal.is-visible { opacity:1; transform:translateY(0); }
---------------------------- */
(() => {
  const revealTargets = $$(".section-title, .section-subtitle, .projects-cart, .process-step, .testimonial-card, .faq-item, .about-grid, .contact-form");
  if (!revealTargets.length) return;

  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target); // reveal once
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();

/* ---------------------------
   4) Contact form validation (front-end only)
   Recommended HTML inside form:
   <div class="form-alert" aria-live="polite"></div>

   Optional fields handled:
   #name, #email, #message
---------------------------- */
(() => {
  const form = $(".contact-form");
  if (!form) return;

  const alertBox = $(".form-alert", form);

  const showAlert = (message, type = "success") => {
    if (!alertBox) return;

    alertBox.textContent = message;
    alertBox.classList.remove("error");
    if (type === "error") alertBox.classList.add("error");

    alertBox.style.display = "block";
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = ($("#name", form)?.value || "").trim();
    const email = ($("#email", form)?.value || "").trim();
    const message = ($("#message", form)?.value || "").trim();

    if (name.length < 2) {
      showAlert("Please enter a valid name (at least 2 characters).", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showAlert("Please enter a valid email address.", "error");
      return;
    }

    if (message.length < 10) {
      showAlert("Please write a message (at least 10 characters).", "error");
      return;
    }

    showAlert("Message validated successfully. Connect this form to EmailJS or a backend to send it.", "success");
    form.reset();
  });
})();

/* ---------------------------
   5) Back-to-top button behavior
   Needs HTML:
   <button class="back-to-top" aria-label="Back to top" type="button">
     <i class="fas fa-arrow-up"></i>
   </button>
---------------------------- */
(() => {
  const btn = $(".back-to-top");
  if (!btn) return;

  const toggle = () => {
    if (window.scrollY > 500) btn.classList.add("show");
    else btn.classList.remove("show");
  };

  window.addEventListener("scroll", toggle, { passive: true });
  window.addEventListener("load", toggle);

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();