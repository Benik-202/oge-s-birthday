// Fills the confession section from js/confession-data.js.
import { confession } from "../confession-data.js";
import { isPreview, removeSection } from "./draft.js";

export function initConfession() {
  const root = document.querySelector("#confession-body");
  if (!root) return;
  if (!isPreview && !confession.message.trim()) { removeSection("confession"); return; }

  const lead = document.querySelector("#confession-lead");
  lead.textContent = confession.leadIn;
  lead.hidden = !confession.leadIn;

  const parts = confession.message.trim().split(/\n\s*\n/).filter(Boolean);
  (parts.length ? parts : ["Your words go here."]).forEach((text) => {
    const p = document.createElement("p");
    p.className = "reveal";
    p.textContent = text;
    root.append(p);
  });

  // Photos that are missing take their frame with them.
  document.querySelectorAll("#confession img[data-src]").forEach((image) => {
    image.addEventListener("error", () => image.closest("figure").remove());
    image.loading = "lazy";
    image.src = image.dataset.src;
  });
}
