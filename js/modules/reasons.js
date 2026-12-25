// Builds the reason cards from js/reasons-data.js.
import { reasons } from "../reasons-data.js";
import { isPreview, removeSection } from "./draft.js";

const HEART = '<svg class="reason__heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C-4 11 4-2 12 6c8-8 16 5 0 15z"/></svg>';

export function initReasons() {
  const list = document.querySelector("#reason-cards");
  if (!list) return;

  const ready = reasons.filter((reason) => isPreview || reason.text.trim());
  if (!ready.length) { removeSection("reasons"); return; }

  ready.forEach((reason, index) => {
    const card = document.createElement("li");
    card.className = "reason reveal";
    card.innerHTML = `<h3><button type="button" aria-expanded="false" aria-controls="reason-${index}">${HEART}<span></span></button></h3>
      <div class="reason__body" id="reason-${index}"><div><p></p></div></div>`;
    const button = card.querySelector("button");
    button.querySelector("span").textContent = reason.title;
    card.querySelector("p").textContent = reason.text.trim() || "Still to be written.";

    if (reason.photo) {
      const image = new Image();
      image.className = "reason__photo";
      image.alt = `Photo of Oge: ${reason.title}`;
      image.loading = "lazy";
      image.addEventListener("error", () => image.remove());
      image.src = reason.photo;
      card.prepend(image);
    }

    button.addEventListener("click", () => {
      const open = card.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
    list.append(card);
  });
}
