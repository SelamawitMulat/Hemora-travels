// Booking page: basic client-side validation + confirmation message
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
    const form = document.getElementById("booking-form");
    const msg = document.getElementById("form-message");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = (document.getElementById("full-name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const phone = (document.getElementById("phone")?.value || "").trim();
      const category = (document.getElementById("category")?.value || "").trim();
      const destination = (document.getElementById("destination")?.value || "").trim();
      const departureDate = (document.getElementById("departure-date")?.value || "").trim();
      const returnDate = (document.getElementById("return-date")?.value || "").trim();
      const travelers = Number(document.getElementById("travelers")?.value || 1);
      const travelClass = (document.getElementById("travel-class")?.value || "").trim();
      const specialRequests = (document.getElementById("special-requests")?.value || "").trim();
      const payment = form.querySelector('input[name="payment"]:checked')?.value || "";

      if (!fullName) return setMessage(msg, "Please enter your full name.", "error");
      if (!email || !isValidEmail(email)) return setMessage(msg, "Please enter a valid email address.", "error");
      if (!phone) return setMessage(msg, "Please enter your phone number.", "error");
      if (!category) return setMessage(msg, "Please select a trip category.", "error");
      if (!destination) return setMessage(msg, "Please select a destination.", "error");
      if (!departureDate) return setMessage(msg, "Please select a departure date.", "error");
      if (Number.isNaN(travelers) || travelers < 1) return setMessage(msg, "Number of travelers must be at least 1.", "error");
      if (!travelClass) return setMessage(msg, "Please select a travel class.", "error");
      if (!payment) return setMessage(msg, "Please choose a payment method.", "error");

      if (returnDate && returnDate < departureDate) {
        return setMessage(msg, "Return date cannot be earlier than departure date.", "error");
      }

      setMessage(msg, "Submitting booking...", "info");

      try {
        const apiBase = localStorage.getItem("HT_API_BASE") || "";
        if (apiBase) {
          const res = await fetch(`${apiBase.replace(/\/$/, "")}/api/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fullName,
              email,
              phone,
              category,
              destination,
              departureDate,
              returnDate: returnDate || null,
              travelers,
              travelClass,
              payment,
              specialRequests,
            }),
          });
          if (!res.ok) throw new Error("Request failed");
        }

        form.reset();
        setMessage(msg, "Booking received! We’ll contact you soon with confirmation.", "success");
      } catch {
        setMessage(msg, "Could not submit right now. Please try again later.", "error");
      }
    });
  });
})();


