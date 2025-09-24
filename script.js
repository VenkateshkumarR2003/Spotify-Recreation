document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.querySelector(".controls .play-btn-main");
  let isPlaying = false;

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      playBtn.textContent = isPlaying ? "▶" : "⏸";
      isPlaying = !isPlaying;
    });
  }

  const profile = document.querySelector(".profile");
  const profileMenu = document.querySelector(".profile-menu");

  if (profile && profileMenu) {
    profile.addEventListener("click", (e) => {
      e.stopPropagation();
      profileMenu.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!profile.contains(e.target)) {
        profileMenu.classList.remove("show");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") profileMenu.classList.remove("show");
    });
  }

  const faders = document.querySelectorAll(".fade-in");
  const appearOptions = { threshold: 0.1 };

  const appearOnScroll = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      obs.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach((fader) => appearOnScroll.observe(fader));

  const toggleBtn = document.querySelector(".toggle-btn");
  const sidebar = document.querySelector(".sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("active");

      toggleBtn.textContent = sidebar.classList.contains("active") ? "✖" : "☰";
    });
  }
});
