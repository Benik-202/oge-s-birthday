// PHASE 3: Opening experience. Seals the page, then opens it on request.
export function initWelcome() {
  const button = document.querySelector("#open-surprise");
  const next = document.querySelector("#intro");
  const nextTitle = document.querySelector("#intro-title");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let opening = false;
  let openHandler = () => {};

  // A link straight to a later chapter skips the seal.
  if (!location.hash || location.hash === "#welcome") {
    document.body.classList.add("is-sealed");
  }

  function reveal() {
    document.body.classList.remove("is-sealed");
    next.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    nextTitle.setAttribute("tabindex", "-1");
    nextTitle.focus({ preventScroll: true });
    opening = false;
  }

  function releasePetals() {
    const box = button.getBoundingClientRect();
    for (let i = 0; i < 24; i += 1) {
      const petal = document.createElement("span");
      const angle = (i / 24) * Math.PI * 2;
      const distance = 90 + Math.random() * 130;
      petal.className = "petal";
      petal.setAttribute("aria-hidden", "true");
      petal.style.left = `${box.left + box.width / 2}px`;
      petal.style.top = `${box.top + box.height / 2}px`;
      petal.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
      petal.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
      petal.style.setProperty("--turn", `${Math.random() * 360}deg`);
      petal.addEventListener("animationend", () => petal.remove());
      document.body.append(petal);
    }
  }

  button.addEventListener("click", (event) => {
    event.preventDefault();
    if (opening) return;
    if (document.body.classList.contains("is-sealed")) openHandler(); // must run during the tap
    if (!document.body.classList.contains("is-sealed") || reducedMotion.matches) {
      reveal();
      return;
    }
    opening = true;
    releasePetals();
    setTimeout(reveal, 900);
  });

  return {
    onOpen(handler) {
      openHandler = handler;
    },
  };
}
