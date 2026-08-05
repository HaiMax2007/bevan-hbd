import { content } from '../data/content.js';

/**
 * Scene 3 of the opening sequence, and the book's actual front cover. A
 * fixed full-screen overlay that sits above the book itself, so the story
 * only begins — and music only starts — after a deliberate "open the book"
 * gesture, which also satisfies browser autoplay restrictions. Not a
 * numbered chapter, the same way a book's cover isn't page 1.
 *
 * @param {{ onOpen: () => void }} options
 */
export function createCoverScene({ onOpen }) {
  const copy = content.scenes.cover;

  const el = document.createElement('div');
  el.className = 'scene scene--cover';
  el.id = 'scene-cover';

  const frame = document.createElement('div');
  frame.className = 'cover-frame';
  frame.setAttribute('aria-hidden', 'true');

  const title = document.createElement('h1');
  title.className = 'scene__cover-title reveal in-view';
  title.textContent = copy.title;

  const subtitle = document.createElement('p');
  subtitle.className = 'scene__cover-subtitle reveal in-view reveal-delay-1';
  subtitle.textContent = `${copy.subtitlePrefix} ${content.meta.recipientName}`;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn--primary reveal in-view reveal-delay-2';
  button.textContent = copy.startLabel;
  button.addEventListener('click', () => {
    el.classList.add('is-hidden');
    onOpen?.();
  });

  el.append(frame, title, subtitle, button);
  return el;
}
