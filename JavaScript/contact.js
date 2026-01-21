// Contact page: client-side validation + friendly success message (no page reload)
(() => {
  function setMessage(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = type ? `form-message form-message--${type}` : "form-message";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const msg = document.getElementById("form-message");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = (document.getElementById("name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const message = (document.getElementById("message")?.value || "").trim();

      if (!name) return setMessage(msg, "Please enter your full name.", "error");
      if (!email || !isValidEmail(email)) return setMessage(msg, "Please enter a valid email address.", "error");
      if (!message || message.length < 10) return setMessage(msg, "Please write a message (at least 10 characters).", "error");

      setMessage(msg, "Sending...", "info");

      // Phase 1 (static site): just show success locally.
      // Phase 3+4 (backend + DB): we'll POST to the API.
      try {
        const apiBase = localStorage.getItem("HT_API_BASE") || "";
        if (apiBase) {
          const res = await fetch(`${apiBase.replace(/\/$/, "")}/api/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
          });
          if (!res.ok) throw new Error("Request failed");
        }

        form.reset();
        setMessage(msg, "Thanks! Your message was sent successfully.", "success");
      } catch {
        setMessage(msg, "Could not send right now. Please try again later.", "error");
      }
    });
  });
})();


