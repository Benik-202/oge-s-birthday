// Opens the gift box and reveals what is set in js/gift-data.js.
import { gift } from "../gift-data.js";

export function initGift() {
  const box = document.querySelector("#gift-box");
  const reveal = document.querySelector("#gift-reveal");
  if (!box || !reveal) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  reveal.querySelector("h3").textContent = gift.title;
  reveal.querySelector("p").textContent = gift.message;
  const figure = reveal.querySelector("figure");
  const image = figure.querySelector("img");
  image.alt = gift.alt;
  image.addEventListener("error", () => figure.remove());
  if (gift.photo) image.src = gift.photo;
  else figure.remove();

  function burst() {
    const area = box.getBoundingClientRect();
    for (let i = 0; i < 40; i += 1) {
      const bit = document.createElement("span");
      bit.className = "petal";
      bit.setAttribute("aria-hidden", "true");
      bit.style.left = `${area.left + area.width / 2}px`;
      bit.style.top = `${area.top + area.height * 0.4}px`;
      bit.style.setProperty("--x", `${(Math.random() - 0.5) * 340}px`);
      bit.style.setProperty("--y", `${-60 - Math.random() * 220}px`);
      bit.style.setProperty("--turn", `${Math.random() * 540}deg`);
      bit.addEventListener("animationend", () => bit.remove());
      document.body.append(bit);
    }
  }

  box.addEventListener("click", () => {
    box.disabled = true;
    box.classList.add("is-open");
    if (!calm.matches) burst();
    setTimeout(() => {
      box.hidden = true;
      reveal.hidden = false;
      reveal.focus({ preventScroll: true });
      reveal.scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" });
    }, calm.matches ? 0 : 900);
  });
}
