/* Navigation drawer, safe scroll reveal, and preview-only form handling */
(function () {
  // Mobile nav toggle
  const toggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-nav-mobile]");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Safe scroll reveals (respects prefers-reduced-motion; never leaves content hidden)
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!reduced && nodes.length && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.01 }
    );
    nodes.forEach((el) => io.observe(el));
    // Safety fallback so nothing on tall pages can ever stay invisible
    setTimeout(() => {
      nodes.forEach((el) => el.classList.add("is-visible"));
    }, 1400);
  } else {
    nodes.forEach((el) => el.classList.add("is-visible"));
  }

  // Preview-only forms: never submit anywhere
  document.querySelectorAll("form[data-preview-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent =
          "Preview: form not live yet — nothing was sent or stored. To book a real session, use the Calendly link on this page.";
        status.classList.add("is-visible");
      }
    });
  });
})();
