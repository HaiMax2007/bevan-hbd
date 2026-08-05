import { content } from '../data/content.js';
import { createParticles } from '../components/particles.js';
import { typeText, delay } from '../components/handwriting.js';

const REDUCED = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The book's closing sequence — not a numbered chapter. Turning to this
 * page plays out on its own (see PROJECT_SPEC.md's "Closing Experience"):
 * a handwritten "one more thing", one last look at the name, a closing
 * quote, then the book quietly closes and the music fades. Re-turning to
 * this page (after navigating away mid-sequence) replays it from the top.
 *
 * @param {Object} deps
 * @param {ReturnType<typeof import('../components/musicPlayer.js').createMusicPlayer>} deps.music
 * @param {{ element?: HTMLElement }} deps.bookRef - filled in with the book
 *   shell element once it exists (see main.js) — read lazily, since this
 *   page is built before the book shell that contains it.
 */
export function createEndingPage({ music, bookRef }) {
  const copy = content.pages.ending;

  const page = document.createElement('article');
  page.id = 'ending';
  page.className = 'book__page book__page--ending';

  const scroll = document.createElement('div');
  scroll.className = 'page__scroll';

  const wrap = document.createElement('div');
  wrap.className = 'ending';

  const handwritten = document.createElement('p');
  handwritten.className = 'ending__handwritten';

  const birthday = document.createElement('div');
  birthday.className = 'ending__birthday';
  birthday.innerHTML = `
    <p class="ending__birthday-prefix">${copy.birthdayLinePrefix}</p>
    <p class="ending__birthday-name">${content.meta.recipientName} ❤️</p>
  `;

  const quote = document.createElement('div');
  quote.className = 'ending__quote';
  copy.quote.forEach((line) => {
    const p = document.createElement('p');
    p.textContent = line;
    quote.appendChild(p);
  });

  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'ending__replay';
  replay.textContent = copy.replayLabel;
  replay.addEventListener('click', () => window.location.reload());

  wrap.append(handwritten, birthday, quote, replay);
  scroll.appendChild(wrap);
  page.appendChild(scroll);

  createParticles({ container: page, count: 14, local: true });

  let token = 0;

  function reset() {
    handwritten.textContent = '';
    birthday.classList.remove('is-visible');
    quote.classList.remove('is-visible');
    replay.classList.remove('is-visible');
    bookRef.element?.classList.remove('is-closing');
  }

  async function play() {
    token += 1;
    const myToken = token;
    reset();
    const beat = REDUCED() ? 350 : 1500;
    const alive = () => myToken === token;

    await delay(REDUCED() ? 150 : 600);
    if (!alive()) return;

    await typeText(handwritten, copy.handwrittenLine);
    if (!alive()) return;

    await delay(beat);
    if (!alive()) return;
    birthday.classList.add('is-visible');

    await delay(beat + 300);
    if (!alive()) return;
    quote.classList.add('is-visible');

    await delay(beat + 500);
    if (!alive()) return;
    bookRef.element?.classList.add('is-closing');
    await Promise.all([music.fadeOut(REDUCED() ? 300 : 1500), delay(REDUCED() ? 300 : 1500)]);
    if (!alive()) return;

    await delay(400);
    if (!alive()) return;
    replay.classList.add('is-visible');
  }

  return {
    element: page,
    onActivate: play,
    onDeactivate() {
      token += 1; // invalidate any in-flight sequence
      reset();
    },
  };
}
