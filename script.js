const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".site-nav");
const navLinks = navigation ? [...navigation.querySelectorAll('a[href^="#"]')] : [];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Mobile navigation ---------- */

function setMenu(open) {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !navigation?.classList.contains("open")) return;
  setMenu(false);
  menuButton?.focus();
});

document.addEventListener("click", (event) => {
  if (!navigation?.classList.contains("open") || header?.contains(event.target)) return;
  setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) setMenu(false);
});

/* ---------- Header elevation ---------- */

function updateHeader() {
  header?.classList.toggle("scrolled", window.scrollY > 6);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ---------- Current section in navigation ---------- */

const sections = navLinks
  .filter((link) => !link.classList.contains("nav-cta"))
  .map((link) => ({ link, section: document.querySelector(link.hash) }))
  .filter((item) => item.section);

function setActiveSection(id) {
  sections.forEach(({ link }) => {
    const isActive = link.hash === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if (sections.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveSection(visible.target.id);
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach(({ section }) => sectionObserver.observe(section));
}

/* ---------- Scroll reveal ---------- */

if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -40px 0px", threshold: 0.12 }
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    revealObserver.observe(element);
  });
}

/* ---------- Footer year ---------- */

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
