// Gallery photos. Write your own captions between the quotes ("" shows none).
// ratio is the shape of the tile. The full-screen view always shows the whole photo.
const HER = "assets/images/her/gallery-";
const MEM = "assets/images/memories/memory-";
const photo = (src, ratio, caption = "", alt = "Photo of Oge") => ({ src, ratio, caption, alt });

export const gallery = [
  photo(`${HER}01.jpg`, "3 / 4", ""),
  photo(`${HER}02.jpg`, "1 / 1", ""),
  photo(`${MEM}01.jpg`, "4 / 3", "", "A shared memory"),
  photo(`${HER}03.jpg`, "4 / 5", ""),
  photo(`${HER}04.jpg`, "3 / 2", ""),
  photo(`${HER}05.jpg`, "2 / 3", ""),
  photo(`${MEM}02.jpg`, "4 / 5", "", "A shared memory"),
  photo(`${HER}06.jpg`, "1 / 1", ""),
  photo(`${MEM}03.jpg`, "3 / 2", "", "A shared memory"),
];
