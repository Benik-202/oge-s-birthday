// Gallery photos. Write your own captions between the quotes ("" shows none).
// ratio is the shape of the tile. The full-screen view always shows the whole photo.
const HER = "assets/images/her/gallery-";
const photo = (src, ratio, caption = "", alt = "Photo of Oge") => ({ src, ratio, caption, alt });

export const gallery = [
  photo(`${HER}04.jpg`, "3 / 2", ""),
  photo(`${HER}09.jpg`, "3 / 4", ""),
  photo(`${HER}01.jpg`, "3 / 4", ""),
  photo(`${HER}06.jpg`, "2 / 3", ""),
  photo(`${HER}11.jpg`, "3 / 4", ""),
  photo(`${HER}02.jpg`, "3 / 4", ""),
  photo(`${HER}08.jpg`, "3 / 4", ""),
  photo(`${HER}05.jpg`, "2 / 3", ""),
  photo(`${HER}03.jpg`, "4 / 5", ""),
  photo(`${HER}10.jpg`, "3 / 4", ""),
  photo(`${HER}07.jpg`, "9 / 16", ""),
];
