import { content } from '../data/content.js';
import { createParticles } from '../components/particles.js';

/**
 * Chapter Eight: the emotional climax — just the name reveal, large and
 * decorated. The heartfelt message itself lives on the next page, the
 * Personal Letter (see personalLetter.js); this page is the single beat of
 * "it's your day," not the letter.
 */
export function createBirthdayChapterPage() {
  const copy = content.pages.birthdayChapter;

  const page = document.createElement('article');
  page.id = 'birthday-chapter';
  page.className = 'book__page book__page--birthday';

  const glow = document.createElement('div');
  glow.className = 'birthday__glow';
  glow.setAttribute('aria-hidden', 'true');
  page.appendChild(glow);

  const scroll = document.createElement('div');
  scroll.className = 'page__scroll';

  const content_ = document.createElement('div');
  content_.className = 'page__content reveal page__content--centered';

  const label = document.createElement('p');
  label.className = 'page__chapter-label';
  label.textContent = 'Chapter Eight';
  content_.appendChild(label);

  const lead = document.createElement('p');
  lead.className = 'birthday__lead';
  lead.textContent = copy.lead;
  content_.appendChild(lead);

  const eyebrow = document.createElement('p');
  eyebrow.className = 'birthday__eyebrow';
  eyebrow.textContent = copy.eyebrow;
  content_.appendChild(eyebrow);

  const name = document.createElement('h1');
  name.className = 'birthday__name';
  name.textContent = content.meta.recipientName;
  content_.appendChild(name);

  const number = document.createElement('span');
  number.className = 'page__number';
  number.textContent = '08';
  content_.appendChild(number);

  scroll.appendChild(content_);
  page.appendChild(scroll);

  createParticles({ container: page, count: 26, local: true });

  return page;
}
