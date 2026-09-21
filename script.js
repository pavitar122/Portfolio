const tabs = document.querySelectorAll(".tab, .file-link");
const sections = document.querySelectorAll("section[id]");
const menu = document.querySelector(".menu-toggle");
const links = document.querySelector(".top-links");
const activityButtons = document.querySelectorAll(".activity-icon");
const projectLinks = document.querySelectorAll(".project-arrow");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

activityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activityButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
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
  links.classList.toggle("mobile-visible");
});

links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => links.classList.remove("mobile-visible"));
});

projectLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const card = link.closest(".project-card");
    const title = card.querySelector("h3").textContent;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = `${title} · case study available on request`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    window.setTimeout(() => {
      toast.classList.remove("show");
      window.setTimeout(() => toast.remove(), 250);
    }, 2600);
  });
});
