// Background music and optional sound effects. Nothing plays before she taps.
// Put the browser-ready selected song at assets/audio/background-music.mp3.
// Choices are remembered until the tab is closed (sessionStorage).
import { initEffects } from "./effects.js";

const load = (key) => { try { return sessionStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { sessionStorage.setItem(key, value); } catch { /* private mode */ } };

export function initMusic() {
  const audio = document.querySelector("#music");
  const float = document.querySelector(".music-float");
  const button = float.querySelector("#music-toggle");
  const stopButton = float.querySelector("#music-stop");
  const hint = document.querySelector("#welcome-music-toggle");
  const icon = button.querySelector(".icon");
  const more = float.querySelector("[data-more]");
  const panel = float.querySelector(".music-panel");
  const slider = float.querySelector("[data-volume]");
  const effects = float.querySelector("[data-effects]");
  const controls = document.querySelector("[data-music-controls]");
  const toggle = controls.querySelector("[data-music-toggle]");
  const restart = controls.querySelector("[data-music-restart]");
  let missing = false;
  let resumeOnReturn = false;
  let collapseTimer;
  let hasPlayed = load("music") !== null;

  const stored = Number(load("volume") ?? 0.6);
  slider.value = stored;
  audio.volume = stored;
  // Some phones (notably iPhones) ignore page volume: hide the slider there.
  if (Math.abs(audio.volume - stored) > 0.01) slider.closest("label").hidden = true;
  slider.addEventListener("input", () => {
    audio.volume = Number(slider.value);
    save("volume", slider.value);
  });

  effects.checked = load("effects") !== "off";
  effects.addEventListener("change", () => save("effects", effects.checked ? "on" : "off"));
  initEffects(() => effects.checked, () => Number(slider.value));

  function showState() {
    const playing = !audio.paused;
    button.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    icon.classList.toggle("icon--music", playing);
    icon.classList.toggle("icon--music-off", !playing);
    toggle.textContent = playing ? "Pause music" : "Play music";
    stopButton.textContent = playing ? "Stop music" : hasPlayed ? "Continue music" : "Play music";
    hint.textContent = playing ? "Pause music" : hasPlayed ? "Resume music" : "Turn your sound on";
    hint.setAttribute("aria-pressed", String(playing));
  }

  function play() {
    if (missing) return;
    float.hidden = false;
    audio.play().catch(showState);
  }

  // Used by "Open Your Surprise": does not override a pause she chose.
  function start() {
    float.hidden = missing;
    if (load("music") !== "off") play();
  }

  function flip() {
    const turnOn = audio.paused;
    save("music", turnOn ? "on" : "off");
    if (turnOn) play();
    else audio.pause();
  }

  function toggleStopButton() {
    if (audio.paused) {
      save("music", "on");
      play();
    } else {
      save("music", "off");
      audio.pause();
    }
  }

  function disable() {
    missing = true;
    float.hidden = true;
    controls.hidden = true;
    document.querySelector(".welcome__hint").hidden = true;
  }

  audio.addEventListener("play", () => { hasPlayed = true; showState(); });
  audio.addEventListener("pause", showState);
  audio.addEventListener("error", disable);
  if (audio.error) disable();

  button.addEventListener("click", () => {
    setExpanded(true);
    scheduleCollapse();
    flip();
  });
  stopButton.addEventListener("click", toggleStopButton);
  hint.addEventListener("click", flip);
  toggle.addEventListener("click", flip);
  restart.addEventListener("click", () => {
    audio.currentTime = 0;
    save("music", "on");
    play();
  });

  function setPanel(open) {
    panel.hidden = !open;
    more.setAttribute("aria-expanded", String(open));
  }
  function setExpanded(open) {
    float.classList.toggle("is-expanded", open);
    if (!open) clearTimeout(collapseTimer);
  }
  function scheduleCollapse() {
    clearTimeout(collapseTimer);
    collapseTimer = setTimeout(() => {
      setPanel(false);
      setExpanded(false);
    }, 3000);
  }
  float.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      clearTimeout(collapseTimer);
      setExpanded(true);
    }
  });
  float.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") scheduleCollapse();
  });
  more.addEventListener("click", () => {
    setPanel(panel.hidden);
    scheduleCollapse();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setPanel(false);
      setExpanded(false);
    }
  });
  document.addEventListener("click", (event) => {
    if (!float.contains(event.target)) {
      setPanel(false);
      setExpanded(false);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      resumeOnReturn = !audio.paused;
      audio.pause();
    } else if (resumeOnReturn) play();
  });

  if (!missing) {
    controls.hidden = false;
    if (!document.body.classList.contains("is-sealed")) {
      float.hidden = false;
      // After a reload, browsers need a fresh tap before music can continue.
      if (load("music") === "on") {
        document.addEventListener("click", (event) => {
          if (!float.contains(event.target) && !controls.contains(event.target) && load("music") === "on") play();
        }, { once: true });
      }
    }
  }
  showState();

  return { play: start };
}
