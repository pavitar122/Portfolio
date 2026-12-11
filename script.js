const navLinks = document.querySelectorAll(".tab, .file-link, .top-links a");
const menu = document.querySelector(".menu-toggle");
const menuIcon = menu.querySelector(".menu-icon");
const links = document.querySelector(".top-links");
const stacked = matchMedia("(max-width: 900px)");

// Which section is in view: the last one whose top has passed 35% of the screen.
// skills.json only gets its own highlight when it sits below "about" (narrow screens).
function currentSection() {
  const ids = ["home", "work", "certifications", "about", "skills", "ai", "contact"].filter(
    (id) => id !== "skills" || stacked.matches
  );
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) return "contact";
  let current = "home";
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
  }
  return current;
}

function setActive(id) {
  navLinks.forEach((link) => {
    const on = link.getAttribute("href") === `#${id}` || (id === "skills" && link.closest(".top-links") && link.getAttribute("href") === "#about");
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

let pinnedUntil = 0;
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    if (Date.now() < pinnedUntil) return;
    setActive(currentSection());
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
setActive(currentSection());

// A clicked link stays highlighted while the smooth scroll passes other sections.
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActive(link.getAttribute("href").slice(1));
    pinnedUntil = Date.now() + 900;
    setTimeout(onScroll, 950);
  });
});

function setMenu(open) {
  links.classList.toggle("mobile-visible", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuIcon.textContent = open ? "✕" : "☰";
}

menu.addEventListener("click", (event) => {
  event.stopPropagation();
  setMenu(!links.classList.contains("mobile-visible"));
});
links.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (event) => {
  if (links.classList.contains("mobile-visible") && !links.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("mobile-visible")) {
    setMenu(false);
    menu.focus();
  }
});

const copyButton = document.querySelector(".copy-email");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyButton.textContent = "copied ✓";
    } catch {
      copyButton.textContent = "press Ctrl+C";
    }
    setTimeout(() => (copyButton.textContent = "copy email"), 2000);
  });
}

const revealItems = document.querySelectorAll(".project-card, .certificate-card, .skills-panel, .ai-card, .ai-process, .ai-know");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealItems.forEach((item) => item.classList.add("reveal"));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}
