// Soft chimes made in the browser (no sound files). Off unless she switches them on.
const SOUNDS = {
  "#blow-candles": [523, 659, 784],
  ".envelope": [392, 523],
  "#gift-box": [523, 659, 784, 1047],
};

export function initEffects(enabled, volume) {
  let context;
  document.addEventListener("click", (event) => {
    const match = Object.keys(SOUNDS).find((selector) => event.target.closest(selector));
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!match || !enabled() || !Audio) return;
    context ??= new Audio();
    context.resume();
    SOUNDS[match].forEach((frequency, i) => {
      const at = context.currentTime + i * 0.13;
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.15 * volume() + 0.0002, at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
      tone.connect(gain).connect(context.destination);
      tone.start(at);
      tone.stop(at + 1);
    });
  }, true);
}
