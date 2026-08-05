import { createPageProgress } from './pageProgress.js';
import { createTableOfContents } from './tableOfContents.js';
import { playPageReveal } from './pageReveal.js';

const ICON_CHEVRON_LEFT =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_CHEVRON_RIGHT =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const SWIPE_MIN_DISTANCE = 60;

/**
 * The book shell: a single page viewport plus its chrome (page-turn
 * buttons, the position indicator, the table-of-contents toggle). Exactly
 * one page is visible/interactive at a time; turning a page slides the
 * outgoing page out and the incoming page in.
 *
 * Keyboard, swipe, and the table of contents are only wired up once
 * `book.begin()` is called — that's the same user gesture that dismisses
 * the cover, so none of this is reachable while the cover is still showing.
 *
 * @param {{ element: HTMLElement, tocTitle?: string, nextHint?: string, onActivate?: () => void, onDeactivate?: () => void }[]} pages
 *   `tocTitle` present marks a page as a numbered chapter (shown in the
 *   table of contents and counted by the position indicator); the cover and
 *   closing page omit it, the same way a book's colophon isn't a TOC entry.
 *   `onActivate`/`onDeactivate` let a bespoke page (e.g. the closing
 *   sequence) run its own logic when it's turned to or away from.
 */
export function createBook(pages) {
  const chapters = pages.filter((p) => p.tocTitle);
  const total = pages.length;

  const shell = document.createElement('div');
  shell.className = 'book';

  const viewport = document.createElement('div');
  viewport.className = 'book__viewport';
  pages.forEach(({ element }) => viewport.appendChild(element));
  shell.appendChild(viewport);

  let activeIndex = 0;
  let began = false;

  pages.forEach(({ element }, i) => {
    if (i === 0) {
      element.classList.add('is-active');
    } else {
      element.setAttribute('aria-hidden', 'true');
      element.inert = true;
    }
  });

  // ---------- Page-turn buttons ----------

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'book__nav book__nav--prev';
  prevBtn.innerHTML = `<span class="book__nav-icon">${ICON_CHEVRON_LEFT}</span><span class="book__nav-label">Previous</span>`;
  prevBtn.setAttribute('aria-label', 'Previous page');

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'book__nav book__nav--next';
  nextBtn.setAttribute('aria-label', 'Next page');

  const nextHint = document.createElement('span');
  nextHint.className = 'book__nav-hint';

  const nextIcon = document.createElement('span');
  nextIcon.className = 'book__nav-icon';
  nextIcon.innerHTML = ICON_CHEVRON_RIGHT;
  nextBtn.append(nextHint, nextIcon);

  prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
  nextBtn.addEventListener('click', () => goTo(activeIndex + 1));

  // ---------- Position indicator ----------

  const progress = createPageProgress(chapters.length);

  // ---------- Table of contents ----------

  const toc = createTableOfContents(
    chapters.map(({ tocTitle }) => ({ title: tocTitle })),
    (chapterIndex) => {
      const targetIndex = pages.findIndex((p) => p === chapters[chapterIndex]);
      if (targetIndex !== -1) goTo(targetIndex);
    }
  );

  const chrome = document.createElement('div');
  chrome.className = 'book__chrome';
  chrome.append(prevBtn, progress.element, nextBtn);
  shell.append(chrome, toc.element);

  // ---------- Swipe hint (mobile only, see layout.css) ----------
  // A brief toast over the page card itself, not more bottom chrome — so
  // it never competes with the nav row or the music toggle for space.

  const swipeHint = document.createElement('p');
  swipeHint.className = 'book__swipe-hint';
  swipeHint.innerHTML = '<span class="book__swipe-hint-icon" aria-hidden="true">↔</span> Swipe to turn the page';
  viewport.appendChild(swipeHint);
  let swipeHintTimer = null;

  function dismissSwipeHint() {
    swipeHint.classList.remove('is-visible');
    clearTimeout(swipeHintTimer);
  }

  // ---------- Navigation core ----------

  function updateChrome() {
    prevBtn.disabled = activeIndex === 0;
    const isLast = activeIndex === total - 1;
    nextBtn.classList.toggle('is-hidden', isLast);
    nextBtn.disabled = isLast;
    const current = pages[activeIndex];
    nextHint.textContent = current.nextHint ?? 'Next Page';
    progress.update(Math.min(activeIndex, chapters.length - 1));
  }

  function goTo(index) {
    if (index < 0 || index >= total || index === activeIndex) return;

    dismissSwipeHint();
    const forward = index > activeIndex;
    const outgoing = pages[activeIndex].element;
    const incoming = pages[index].element;

    pages[activeIndex].onDeactivate?.();

    outgoing.classList.remove('is-active');
    outgoing.classList.add(forward ? 'is-exit-prev' : 'is-exit-next');
    outgoing.setAttribute('aria-hidden', 'true');
    outgoing.inert = true;
    outgoing.addEventListener(
      'transitionend',
      () => outgoing.classList.remove('is-exit-prev', 'is-exit-next'),
      { once: true }
    );

    incoming.classList.add(forward ? 'is-enter-from-right' : 'is-enter-from-left');
    void incoming.offsetWidth; // force reflow so the entering position is committed first
    incoming.classList.remove('is-enter-from-right', 'is-enter-from-left');
    incoming.classList.add('is-active');
    incoming.removeAttribute('aria-hidden');
    incoming.inert = false;

    activeIndex = index;
    updateChrome();
    playPageReveal(incoming);
    pages[index].onActivate?.();
  }

  function handleKeydown(event) {
    if (!began) return;
    if (event.key === 'ArrowRight') goTo(activeIndex + 1);
    else if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
  }
  window.addEventListener('keydown', handleKeydown);

  let touchStartX = 0;
  let touchStartY = 0;
  viewport.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );
  viewport.addEventListener(
    'touchend',
    (event) => {
      if (!began) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    },
    { passive: true }
  );

  updateChrome();

  return {
    element: shell,
    /** Called once, from the cover's "open" gesture: reveals chapter one and enables navigation. */
    begin() {
      began = true;
      playPageReveal(pages[0].element);
      pages[0].onActivate?.();
      swipeHint.classList.add('is-visible');
      swipeHintTimer = setTimeout(dismissSwipeHint, 3400);
    },
  };
}
