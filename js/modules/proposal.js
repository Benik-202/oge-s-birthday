// The last screen leads to the question on ask.html.
import { proposal } from "../proposal-data.js";

export function initProposal() {
  const root = document.querySelector("#proposal-stage");
  if (!root) return;
  root.querySelector('[data-part="intro"]').textContent = proposal.intro;
  const portrait = root.querySelector("img[data-portrait]");
  portrait.addEventListener("error", () => portrait.closest("figure").remove());
  portrait.src = "assets/images/her/final-portrait.jpg";
}
