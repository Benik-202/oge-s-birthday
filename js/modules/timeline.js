// Builds the story timeline from js/timeline-data.js.
import { timeline } from "../timeline-data.js";
import { isPreview, removeSection } from "./draft.js";

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

export function initTimeline() {
  const list = document.querySelector("#story-timeline");
  if (!list) return;

  const entries = timeline.filter((entry) => isPreview || entry.text.trim());
  if (!entries.length) { removeSection("story"); return; }

  entries.forEach((entry, index) => {
    const item = make("li", "story__item reveal");
    const card = make("details", "story__card");
    card.open = index === 0;
    const summary = make("summary");
    summary.append(make("h3", "", entry.heading));
    if (entry.date) summary.append(make("span", "story__date", entry.date));
    card.append(summary, make("p", entry.text.trim() ? "" : "story__empty",
      entry.text.trim() || "This memory is still to be written."));
    item.append(card);

    if (entry.photo) {
      const figure = make("figure", "story__photo");
      const image = make("img");
      image.alt = entry.alt || entry.heading;
      image.loading = "lazy";
      image.addEventListener("error", () => figure.remove());
      image.src = entry.photo;
      figure.append(image);
      item.append(figure);
    }
    list.append(item);
  });
}
