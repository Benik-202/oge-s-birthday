// Gentle fade-and-rise the first time a block scrolls into view.
export function initReveal() {
  if (!("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}
