// Gallery photos. Write your own captions between the quotes ("" shows none).
// ratio is the shape of the tile. The full-screen view always shows the whole photo.
const HER = "assets/images/her/gallery-";
const photo = (src, ratio, caption = "", alt = "Photo of Oge") => ({ src, ratio, caption, alt });

export const gallery = [
  photo(`${HER}04.jpg`, "9 / 16", ""),
  photo("assets/images/her/5_cup_pose.jpg", "9 / 16", ""),
  photo(`${HER}01.jpg`, "3 / 4", ""),
  photo(`${HER}06.jpg`, "9 / 16", ""),
  photo("assets/images/her/6_pink_wave.jpg", "9 / 16", ""),
  photo(`${HER}02.jpg`, "3 / 4", ""),
  photo("assets/images/her/7_black_and_white.jpg", "9 / 16", ""),
  photo(`${HER}05.jpg`, "9 / 16", ""),
  photo(`${HER}03.jpg`, "4 / 5", ""),
  photo("assets/images/her/8_muted_wave.jpg", "9 / 16", ""),
  photo(`${HER}07.jpg`, "9 / 16", ""),
];
