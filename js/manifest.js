// Image manifest: every photograph the site expects.
// To use a photo, save it at the path shown. Nothing else needs editing.
// Optional per entry: focus: "50% 20%" moves the crop (left-to-right, top-to-bottom).
const HER = "assets/images/her/";
const MEMORIES = "assets/images/memories/";

const series = (folder, stem, count, type, alt, section, extra = {}) =>
  Array.from({ length: count }, (_, i) => {
    const id = `${stem}-${String(i + 1).padStart(2, "0")}`;
    return { id, file: `${folder}${id}.jpg`, type, alt: `${alt} ${i + 1}`, section, ...extra };
  });

const one = (folder, id, type, alt, section, extra = {}) =>
  ({ id, file: `${folder}${id}.jpg`, type, alt, section, ...extra });

export const images = [
  one(HER, "hero-portrait", "portrait", "Portrait of Oge", "welcome", { file: `${HER}hero-portrait.jpg`, eager: true, focus: "50% 25%" }),
  one(HER, "featured-portrait", "portrait", "Portrait of Oge", "intro", { file: `${HER}featured-portrait.jpg` }),
  ...series(HER, "photo", 5, "portrait", "Photo of Oge", "intro"),
  one(HER, "birthday-portrait", "portrait", "Birthday portrait of Oge", "celebration", { file: `${HER}birthday-portrait.jpg` }),
  one(HER, "world-01", "portrait", "Favourite thing 1", "world", { file: `${HER}gallery-09.jpg` }),
  one(HER, "world-02", "portrait", "Favourite thing 2", "world", { file: `${HER}gallery-01.jpg` }),
  one(HER, "world-03", "portrait", "Favourite thing 3", "world", { file: `${HER}gallery-10.jpg` }),
  ...series(MEMORIES, "memory", 6, "landscape", "Memory", "timeline"),
];
