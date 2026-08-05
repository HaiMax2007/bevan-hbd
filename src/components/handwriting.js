const PREFERS_REDUCED_MOTION = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Types `text` into `el` one character at a time, like a hand writing it
 * out, then resolves. Used for the book's closing sequence. Under
 * prefers-reduced-motion, the text simply appears whole — the pacing of
 * the closing sequence still holds, only the character-by-character motion
 * is skipped.
 *
 * @param {HTMLElement} el
 * @param {string} text
 * @param {number} [charDelay] - ms between characters
 */
export function typeText(el, text, charDelay = 55) {
  el.textContent = '';
  el.classList.add('is-typing');

  if (PREFERS_REDUCED_MOTION()) {
    el.textContent = text;
    el.classList.remove('is-typing');
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let i = 0;
    const tick = () => {
      i += 1;
      el.textContent = text.slice(0, i);
      if (i < text.length) {
        setTimeout(tick, charDelay);
      } else {
        el.classList.remove('is-typing');
        resolve();
      }
    };
    tick();
  });
}

export { delay };
