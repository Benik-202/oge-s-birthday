// Masonry gallery and full-screen viewer. Photos are listed in js/gallery-data.js.
import { gallery } from "../gallery-data.js";
import { smallPhotos } from "../small-photos.js";
import { isPreview, removeSection } from "./draft.js";

export function initGallery() {
  const grid = document.querySelector("#gallery-grid");
  const box = document.querySelector("#lightbox");
  if (!grid || !box) return;
  const view = box.querySelector("img");
  const caption = box.querySelector("figcaption");
  let current = 0;

  const tiles = gallery.map((entry, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile reveal";
    tile.disabled = true; // enabled once the photo exists
    tile.style.aspectRatio = entry.ratio;
    tile.dataset.file = entry.src.split("/").pop();
    const image = new Image();
    image.alt = `${entry.alt} (${index + 1})`;
    tile.setAttribute("aria-label", `Open ${entry.caption || image.alt}`);
    image.loading = "lazy";
    image.decoding = "async";
    image.sizes = "(min-width: 900px) 24rem, 50vw";
    image.addEventListener("load", () => { tile.disabled = false; tile.classList.add("is-loaded"); });
    const missing = () => {
      tile.dataset.missing = "true";
      image.remove();
      if (isPreview) return;
      tile.remove();
      if (!grid.children.length) removeSection("gallery");
    };
    image.addEventListener("error", missing);
    if (smallPhotos.includes(entry.src)) {
      image.srcset = `${entry.src.replace(".jpg", "-small.jpg")} 600w, ${entry.src} 1600w`;
    }
    image.src = entry.src;
    tile.append(image);
    // Lazy photos only fail when scrolled to, so ask early and avoid a section vanishing in view.
    if (!isPreview) {
      fetch(entry.src, { method: "HEAD" })
        .then((response) => { if (response.status === 404) missing(); })
        .catch(() => {});
    }
    tile.addEventListener("click", () => { show(index); box.showModal(); });
    grid.append(tile);
    return tile;
  });

  function show(index) {
    current = index;
    const entry = gallery[index];
    view.classList.add("is-changing");
    view.onload = () => view.classList.remove("is-changing");
    view.src = entry.src;
    view.alt = `${entry.alt} (${index + 1})`;
    caption.textContent = entry.caption;
  }

  // Move to the next photo that exists, wrapping around.
  function step(direction) {
    let next = current;
    do next = (next + direction + gallery.length) % gallery.length;
    while (tiles[next].dataset.missing && next !== current);
    if (next !== current) show(next);
  }

  box.querySelector("[data-prev]").addEventListener("click", () => step(-1));
  box.querySelector("[data-next]").addEventListener("click", () => step(1));
  box.querySelector("[data-close]").addEventListener("click", () => box.close());
  box.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  let startX = null;
  view.addEventListener("pointerdown", (event) => { startX = event.isPrimary ? event.clientX : null; });
  view.addEventListener("pointercancel", () => { startX = null; });
  view.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const moved = event.clientX - startX;
    startX = null;
    if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
  });
}
