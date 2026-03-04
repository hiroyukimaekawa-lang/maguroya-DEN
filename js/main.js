(() => {
  const targets = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const slides = document.querySelectorAll(".concept-slide");
  if (slides.length > 1) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
    }, 4200);
  }

  const menuBtn = document.querySelector(".hero__hamburger");
  const mobileNav = document.querySelector(".hero__mobile-nav");
  if (menuBtn && mobileNav) {
    const mobileLinks = mobileNav.querySelectorAll("a");

    const closeMenu = () => {
      menuBtn.classList.remove("is-open");
      mobileNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuBtn.classList.toggle("is-open", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));
  }
})();
