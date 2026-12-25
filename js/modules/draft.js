// On your computer (localhost) or with ?preview in the address, empty slots are shown
// so you can see what is still missing. On the live site they are hidden.
export const isPreview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)
  || new URLSearchParams(location.search).has("preview");

if (isPreview) document.documentElement.classList.add("is-preview");

// Removes a whole section and its menu link.
export function removeSection(id) {
  document.getElementById(id)?.remove();
  document.querySelector(`.site-nav a[href="#${id}"]`)?.closest("li").remove();
}
