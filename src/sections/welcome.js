import { content } from '../data/content.js';

/**
 * Fixed full-screen cover that gates the entire experience. It intentionally
 * sits above everything else (see .welcome in layout.css) so the story only
 * begins — and music only starts — after a deliberate user interaction,
 * which also satisfies browser autoplay restrictions.
 *
 * @param {Object} options
 * @param {() => void} options.onStart
 */
export function createWelcomeSection({ onStart }) {
  const copy = content.sections.welcome;

  const el = document.createElement('div');
  el.className = 'welcome';
  el.id = 'welcome';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'welcome__eyebrow reveal in-view';
  eyebrow.textContent = copy.eyebrow;

  const heading = document.createElement('h1');
  heading.className = 'welcome__heading reveal in-view reveal-delay-1';
  heading.textContent = copy.heading;

  const subtext = document.createElement('p');
  subtext.className = 'welcome__subtext reveal in-view reveal-delay-2';
  subtext.textContent = copy.subtext;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn--primary reveal in-view reveal-delay-3';
  button.textContent = copy.startLabel;
  button.addEventListener('click', () => {
    el.classList.add('is-hidden');
    onStart?.();
  });

  el.append(eyebrow, heading, subtext, button);
  return el;
}
