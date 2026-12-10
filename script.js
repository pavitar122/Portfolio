const tabs = document.querySelectorAll(".tab, .file-link");
const sections = document.querySelectorAll("section[id]");
const menu = document.querySelector(".menu-toggle");
const links = document.querySelector(".top-links");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".file-link, .tab").forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-20% 0px -65% 0px" }
);

sections.forEach((section) => observer.observe(section));

menu.addEventListener("click", () => {
  const open = links.classList.toggle("mobile-visible");
  menu.setAttribute("aria-expanded", String(open));
});

links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    links.classList.remove("mobile-visible");
    menu.setAttribute("aria-expanded", "false");
  });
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
