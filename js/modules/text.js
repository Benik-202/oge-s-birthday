// Puts values from content.js into elements marked data-content="key".
export function fillText(content) {
  document.querySelectorAll("[data-content]").forEach((element) => {
    const value = content[element.dataset.content];
    if (value) element.textContent = value;
  });
}
