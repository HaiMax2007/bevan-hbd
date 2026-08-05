import { content } from '../data/content.js';

/**
 * Chapter Nine: the Personal Letter — the book's actual heartfelt message,
 * styled like the last page of a diary (the script typeface used only
 * here, on the envelope's address, and in the closing sequence, so it
 * reads as "Naila's own handwriting" throughout). Ends with her signature.
 */
export function createPersonalLetterPage() {
  const copy = content.pages.personalLetter;

  const page = document.createElement('article');
  page.id = 'personal-letter';
  page.className = 'book__page book__page--letter';

  const scroll = document.createElement('div');
  scroll.className = 'page__scroll';

  const content_ = document.createElement('div');
  content_.className = 'page__content reveal letter';

  const label = document.createElement('p');
  label.className = 'page__chapter-label';
  label.textContent = 'Chapter Nine';
  content_.appendChild(label);

  const eyebrow = document.createElement('p');
  eyebrow.className = 'letter__eyebrow';
  eyebrow.textContent = copy.eyebrow;
  content_.appendChild(eyebrow);

  const body = document.createElement('div');
  body.className = 'letter__body';
  copy.paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    body.appendChild(p);
  });
  content_.appendChild(body);

  if (copy.video) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = document.createElement('video');
    video.className = 'letter__video';
    video.src = copy.video.src;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('aria-label', copy.video.alt);
    if (prefersReducedMotion) {
      video.controls = true;
    } else {
      video.loop = true;
      video.autoplay = true;
    }
    content_.appendChild(video);
  }

  const signature = document.createElement('div');
  signature.className = 'letter__signature';
  signature.innerHTML = `
    <p class="letter__signature-line">${copy.signatureLines[0]}</p>
    <p class="letter__signature-name">${content.meta.authorName} ❤️</p>
  `;
  content_.appendChild(signature);

  const number = document.createElement('span');
  number.className = 'page__number';
  number.textContent = '09';
  content_.appendChild(number);

  scroll.appendChild(content_);
  page.appendChild(scroll);

  return page;
}
