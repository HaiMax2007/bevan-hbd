/**
 * Replays the fade-in-up reveal for a page's `.reveal` elements every time
 * that page becomes the active page in the book. Unlike a scroll-triggered
 * reveal, this must be re-triggerable — a chapter can be turned back to and
 * should settle into place again, not just once on first view.
 */
export function playPageReveal(container) {
  const elements = container.querySelectorAll('.reveal');
  elements.forEach((el) => {
    el.classList.remove('in-view');
    // Force a reflow so the browser registers the reset before re-adding
    // the class — otherwise the animation simply wouldn't restart.
    void el.offsetWidth;
    el.classList.add('in-view');
  });
}
