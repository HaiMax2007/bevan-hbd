import { createPageMedia } from './pageMedia.js';

const FLOURISH_ICON =
  '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 25s-9-5.6-9-12.3C7 9.1 9.9 6.5 13 6.5c1.7 0 3.2.8 4 2.1.8-1.3 2.3-2.1 4-2.1 3.1 0 6 2.6 6 6.7 0 6.7-9 12.3-9 12.3z"/></svg>';

/**
 * Shared builder for the book's plain-text chapters (Introduction, the
 * three Story pages, Memories, Appreciation, Future Wishes), which all
 * share the same two-page-spread layout: a decorative/media "aside" (the
 * left, verso page) and the chapter text (the right, recto page).
 *
 * Page-turn navigation (prev/next, swipe, keyboard, table of contents) is
 * chrome owned by the book shell (see book.js) — this builder only produces
 * a single page's own content, wrapped in an internally-scrollable
 * container so a chapter taller than the viewport scrolls in place rather
 * than ever growing the book's outer frame.
 *
 * @param {Object} options
 * @param {string} options.id
 * @param {'peach'|'rose'|'lavender'} options.modifier - background tint
 * @param {string} options.chapterLabel - e.g. "Chapter One"
 * @param {number} options.pageNumber
 * @param {string} options.title
 * @param {string[]} options.paragraphs
 * @param {{type: 'photo'|'video', src: string, alt: string, style?: 'portrait'|'cinematic'|'tilted'}} [options.media]
 */
export function createChapterPage({ id, modifier, chapterLabel, pageNumber, title, paragraphs, media }) {
  const page = document.createElement('article');
  page.id = id;
  page.className = `book__page book__page--${modifier}`;

  const scroll = document.createElement('div');
  scroll.className = 'page__scroll';

  const spread = document.createElement('div');
  spread.className = 'page__spread';

  // ---------- Aside (verso / left-hand page) ----------
  const aside = document.createElement('div');
  const mediaEl = createPageMedia(media);
  if (mediaEl) {
    aside.className = 'page__aside';
    aside.appendChild(mediaEl);
  } else {
    aside.className = 'page__aside page__aside--decor';
    aside.setAttribute('aria-hidden', 'true');
    aside.innerHTML = `
      <span class="page__aside-numeral">${String(pageNumber).padStart(2, '0')}</span>
      <span class="page__aside-flourish">${FLOURISH_ICON}</span>
    `;
  }

  // ---------- Main (recto / right-hand page) ----------
  const main = document.createElement('div');
  main.className = 'page__main';

  const content = document.createElement('div');
  content.className = 'page__content reveal';

  const label = document.createElement('p');
  label.className = 'page__chapter-label';
  label.textContent = chapterLabel;
  content.appendChild(label);

  const titleEl = document.createElement('h2');
  titleEl.className = 'page__title';
  titleEl.textContent = title;
  content.appendChild(titleEl);

  const divider = document.createElement('div');
  divider.className = 'page__divider';
  divider.setAttribute('aria-hidden', 'true');
  content.appendChild(divider);

  const body = document.createElement('div');
  body.className = 'page__body';
  paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    body.appendChild(p);
  });
  content.appendChild(body);

  main.appendChild(content);

  const number = document.createElement('span');
  number.className = 'page__number';
  number.textContent = String(pageNumber).padStart(2, '0');
  main.appendChild(number);

  spread.append(aside, main);
  scroll.appendChild(spread);
  page.appendChild(scroll);

  return page;
}
