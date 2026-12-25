// Fills each [data-image] component from the manifest.
// If a photo is missing, the labelled placeholder stays.
import { images } from "../manifest.js";
import { isPreview } from "./draft.js";

const byId = new Map(images.map((entry) => [entry.id, entry]));

export function initImages() {
  document.querySelectorAll("[data-image]").forEach((figure) => {
    const entry = byId.get(figure.dataset.image);
    if (!entry) return;

    const area = figure.querySelector(".media__area");
    figure.querySelector(".media__file").textContent = entry.file;
    if (entry.ratio) figure.style.setProperty("--ratio", entry.ratio);
    if (entry.focus) figure.style.setProperty("--focus", entry.focus);
    load(figure, area, entry, Boolean(entry.mobile));
  });
}

function load(figure, area, entry, useMobile) {
  const picture = document.createElement("picture");
  const image = document.createElement("img");
  image.alt = entry.alt;
  image.decoding = "async";
  image.loading = entry.eager ? "eager" : "lazy";
  if (entry.eager) image.fetchPriority = "high";

  if (useMobile) {
    const source = document.createElement("source");
    source.media = "(max-width: 599px)";
    source.srcset = entry.mobile;
    picture.append(source);
    figure.classList.add("media--tall-mobile");
  }

  image.addEventListener("load", () => figure.classList.add("is-filled"));
  image.addEventListener("error", () => {
    picture.remove();
    // The optional birthday portrait leaves no empty frame behind.
    if (entry.id === "birthday-portrait" || (!isPreview && !useMobile)) { figure.remove(); return; }
    // A missing phone crop falls back to the main photo.
    if (useMobile) {
      figure.classList.remove("media--tall-mobile");
      load(figure, area, entry, false);
    }
  });

  picture.append(image);
  area.append(picture);
  image.src = entry.file;
}
