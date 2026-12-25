// PHASE 4: Birthday celebration: heading, candles, confetti, hearts and wishes.
export function initCelebration(content) {
  const section = document.querySelector("#celebration");
  const title = section.querySelector("#celebration-title");
  const candles = [...section.querySelectorAll(".candle")];
  const blowButton = section.querySelector("#blow-candles");
  const status = section.querySelector("#candle-status");
  const wishes = section.querySelector(".celebration__wishes");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const lit = status.textContent;
  let celebrating = false;
  let timers = [];

  // Split the heading into letters; screen readers still hear the whole line.
  function splitTitle() {
    const text = `Happy Birthday, ${content.herName || "you"}`;
    let index = 0;
    title.setAttribute("aria-label", text);
    title.textContent = "";
    text.split(" ").forEach((word, position) => {
      const wrapper = document.createElement("span");
      wrapper.className = "celebration__word";
      wrapper.setAttribute("aria-hidden", "true");
      [...word].forEach((character) => {
        const letter = document.createElement("span");
        letter.className = "celebration__letter";
        letter.style.setProperty("--i", index++);
        letter.textContent = character;
        wrapper.append(letter);
      });
      if (position) title.append(" ");
      title.append(wrapper);
    });
  }

  function fillWishes() {
    if (!content.birthdayWishes?.length) return;
    wishes.replaceChildren(...content.birthdayWishes.map((wish) => {
      const item = document.createElement("li");
      item.textContent = wish;
      return item;
    }));
  }

  function throwConfetti() {
    if (reducedMotion.matches) return;
    const colours = ["#6b1e2e", "#b85c70", "#f3c9cf", "#b8955a", "#d8c093"];
    for (let i = 0; i < 80; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.setAttribute("aria-hidden", "true");
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colours[i % colours.length];
      piece.style.setProperty("--duration", `${2 + Math.random() * 2}s`);
      piece.style.setProperty("--delay", `${Math.random() * 0.6}s`);
      piece.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
      piece.style.setProperty("--turn", `${Math.random() * 720}deg`);
      piece.addEventListener("animationend", () => piece.remove());
      document.body.append(piece);
    }
  }

  function addHearts() {
    for (let i = 0; i < 10; i += 1) {
      const heart = document.createElement("span");
      heart.className = "icon icon--heart float-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.style.left = `${5 + i * 9.5}%`;
      heart.style.setProperty("--duration", `${9 + (i % 4) * 2}s`);
      heart.style.setProperty("--delay", `${(i * 7) % 10}s`);
      section.append(heart);
    }
  }

  function setCandle(candle, number, out) {
    candle.classList.toggle("is-out", out);
    candle.setAttribute("aria-label", `Candle ${number}, ${out ? "blown out" : "lit. Tap to blow it out"}`);
  }

  function checkAllOut() {
    if (celebrating || !candles.every((candle) => candle.classList.contains("is-out"))) return;
    celebrating = true;
    status.textContent = `Yay! Now make a wish, ${content.herName || "love"}.`;
    blowButton.textContent = "Light them again";
    wishes.hidden = false;
    throwConfetti();
  }

  function relight() {
    timers.forEach(clearTimeout);
    celebrating = false;
    candles.forEach((candle, i) => setCandle(candle, i + 1, false));
    status.textContent = lit;
    blowButton.textContent = "Blow out the candles";
    wishes.hidden = true;
  }

  candles.forEach((candle, i) => {
    setCandle(candle, i + 1, false);
    candle.addEventListener("click", () => {
      setCandle(candle, i + 1, true);
      checkAllOut();
    });
  });

  blowButton.addEventListener("click", () => {
    if (celebrating) {
      relight();
      return;
    }
    timers.forEach(clearTimeout);
    timers = candles.map((candle, i) => setTimeout(() => {
      setCandle(candle, i + 1, true);
      checkAllOut();
    }, i * 180));
  });

  splitTitle();
  fillWishes();
  wishes.hidden = true;
  addHearts();

  // Hearts only move while the section is on screen.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      section.classList.toggle("is-live", entry.isIntersecting);
    }).observe(section);
  } else {
    section.classList.add("is-live");
  }
}
