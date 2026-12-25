// Chapter menu: open, close, Escape key and current-section highlight.
export function initMenu() {
  const toggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#site-nav");
  const icon = toggle.querySelector(".icon");
  const links = [...nav.querySelectorAll("a")];

  function setOpen(open) {
    nav.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    icon.classList.toggle("icon--menu", !open);
    icon.classList.toggle("icon--close", open);
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", () => setOpen(nav.hidden));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  if (!("IntersectionObserver" in window)) return;

  // A thin band across the middle of the screen decides the current section.
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      links.forEach((link) => {
        const current = link.hash === `#${entry.target.id}`;
        link.setAttribute("aria-current", String(current));
      });
    });
  }, { rootMargin: "-50% 0px -49% 0px" });

  document.querySelectorAll("main section").forEach((section) => observer.observe(section));
}
