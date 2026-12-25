// Opens the envelope, then writes out the letter in js/letter-data.js word by word.
import { letter } from "../letter-data.js";
import { isPreview, removeSection } from "./draft.js";

export function initLetter() {
  const root = document.querySelector("#letter-stage");
  if (!root) return;
  if (!isPreview && !letter.body.trim()) { removeSection("letter"); return; }
  const button = root.querySelector(".envelope");
  const desk = root.querySelector(".desk");
  const paper = root.querySelector(".paper");
  const skip = root.querySelector("[data-show-all]");
  const portrait = root.querySelector(".desk__portrait");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const drop = () => portrait.remove();
  portrait.addEventListener("error", drop);
  portrait.src = "assets/images/her/letter-portrait.jpg";

  let count = 0;
  const paragraphs = letter.body.trim().split(/\n\s*\n/).filter(Boolean);
  const blocks = [letter.greeting, ...(paragraphs.length ? paragraphs : ["Your letter goes here."]), `${letter.closing}\n${letter.signature}`];
  blocks.forEach((text) => {
    const p = document.createElement("p");
    text.split(/(\s+)/).forEach((part) => {
      if (!part.trim()) { p.append(part); return; }
      const word = document.createElement("span");
      word.textContent = part;
      word.style.setProperty("--i", count++);
      p.append(word);
    });
    paper.append(p);
  });
  const finish = () => { paper.classList.add("is-done"); skip.hidden = true; };
  skip.addEventListener("click", () => { finish(); paper.focus(); });

  button.addEventListener("click", () => {
    button.disabled = true;
    button.classList.add("is-open");
    setTimeout(() => {
      button.hidden = true;
      desk.hidden = false;
      paper.focus({ preventScroll: true });
      desk.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
      if (calm.matches) finish();
      else paper.lastElementChild.querySelector("span:last-of-type").addEventListener("animationend", finish);
    }, calm.matches ? 0 : 1100);
  });
}
