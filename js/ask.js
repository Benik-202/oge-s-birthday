// The question. Each "No" shows the next line, grows "Yes" and shrinks "No".
// After the last line the "No" button is gone. Edit the words below.
const lines = [
  "Why won't you be my girlfriend? Press Yes if you still want to be.",
  "Are you sure? Think about the jokes you'd miss.",
  "Really sure? Look how hopeful the Yes button is.",
  "One more time: will you be my girlfriend?",
  "The No button is tired and has gone home. Will you be my girlfriend?",
];
const yesReply = "Yay! You've made me so happy. ❤️ I promise to be honest with you and to respect you.";
const laterReply = "That's okay. No rush, we'll talk whenever you're ready.";

const question = document.querySelector("#question");
const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const later = document.querySelector("#later");
const sound = document.querySelector("#sound");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let count = 0;

// The song starts again on her first tap, unless she paused it on the main page.
const song = new Audio("assets/audio/A_Thousand_Years_Compressed.mp3");
song.loop = true;
song.preload = "none";
const paused = () => { try { return sessionStorage.getItem("music") === "off"; } catch { return false; } };
const remember = (value) => { try { sessionStorage.setItem("music", value); } catch { /* private mode */ } };
song.addEventListener("play", () => { sound.hidden = false; sound.textContent = "Stop music"; });
song.addEventListener("pause", () => { sound.textContent = "Play music"; });
sound.addEventListener("click", () => {
  remember(song.paused ? "on" : "off");
  if (song.paused) song.play().catch(() => {});
  else { song.pause(); song.currentTime = 0; }
});
const startSong = () => { if (song.paused && !paused()) song.play().catch(() => {}); };

function finish(text) {
  question.textContent = text;
  [yes, no, later].forEach((button) => button.remove());
  question.setAttribute("tabindex", "-1");
  question.focus();
}

function hearts() {
  if (calm.matches) return;
  for (let i = 0; i < 40; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = "❤️";
    heart.style.left = `${Math.random() * 95}%`;
    heart.style.animationDelay = `${Math.random() * 1.5}s`;
    heart.addEventListener("animationend", () => heart.remove());
    document.body.append(heart);
  }
}

no.addEventListener("click", () => {
  startSong();
  question.textContent = lines[count];
  count += 1;
  yes.style.setProperty("--grow", 1 + count * 0.45);
  no.style.setProperty("--shrink", 1 - count * 0.08);
  if (count === lines.length) { no.remove(); yes.focus(); }
});
yes.addEventListener("click", () => { startSong(); finish(yesReply); hearts(); });
later.addEventListener("click", () => finish(laterReply));
