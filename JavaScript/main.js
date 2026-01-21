// Hemora Travels - Vanilla JS enhancements (safe to include on any page)
(() => {
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function toast(message, type = "info") {
    const el = document.createElement("div");
    el.className = `ht-toast ht-toast--${type}`;
    el.textContent = message;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-visible"));
    setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => el.remove(), 250);
    }, 2500);
  }

  ready(() => {
    // Close mobile nav after clicking a link (works with checkbox-based hamburger)
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelectorAll(".nav-links a");
    if (menuToggle && navLinks.length) {
      navLinks.forEach((a) =>
        a.addEventListener("click", () => {
          if (menuToggle.checked) menuToggle.checked = false;
        })
      );
    }

    // Make destination cards clickable when they have an id (simple UX improvement)
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      const go = () => {
        // If this is the homepage, send users to destinations page
        if (location.pathname.endsWith("index.html") || location.pathname.endsWith("/") || location.pathname === "") {
          window.location.href = "destinations.html";
        }
      };
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") go();
      });
    });

    // If any page has forms, give a tiny helpful toast when user tries to submit invalid HTML5 form.
    document.querySelectorAll("form").forEach((form) => {
      form.addEventListener(
        "invalid",
        (e) => {
          e.preventDefault();
          toast("Please fill the required fields correctly.", "warning");
        },
        true
      );
    });
  });
})();


