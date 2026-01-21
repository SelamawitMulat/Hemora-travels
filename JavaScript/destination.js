// Destinations page: small interactivity for category buttons + video UX
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    // Highlight the last chosen category
    const buttons = document.querySelectorAll(".category-btn");
    const last = localStorage.getItem("HT_LAST_CATEGORY");
    if (last && buttons.length) {
      buttons.forEach((btn) => {
        if (btn.dataset.category === last) btn.classList.add("is-selected");
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.category) localStorage.setItem("HT_LAST_CATEGORY", btn.dataset.category);
      });
    });

    // Improve video behavior: if autoplay is blocked, show controls + leave it paused
    const video = document.getElementById("dest-video");
    if (video && typeof video.play === "function") {
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          video.controls = true;
        });
      }
    }
  });
})();


