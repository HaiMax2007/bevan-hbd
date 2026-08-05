import { content } from '../data/content.js';

const SEAL_ICON =
  '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 25s-9-5.6-9-12.3C7 9.1 9.9 6.5 13 6.5c1.7 0 3.2.8 4 2.1.8-1.3 2.3-2.1 4-2.1 3.1 0 6 2.6 6 6.7 0 6.7-9 12.3-9 12.3z"/></svg>';

/**
 * Scene 2 of the opening sequence: an envelope addressed to the recipient,
 * closed with a wax seal. Breaking the seal lifts the flap and the letter
 * rises out, then the scene hands off to the cover (scene 3).
 *
 * @param {{ onOpen: () => void }} options
 */
export function createEnvelopeScene({ onOpen }) {
  const copy = content.scenes.envelope;

  const el = document.createElement('div');
  el.className = 'scene scene--envelope';
  el.id = 'scene-envelope';

  const art = document.createElement('div');
  art.className = 'envelope-art reveal in-view';
  art.innerHTML = `
    <div class="envelope-art__body">
      <div class="envelope-art__address">
        <p class="envelope-art__to-label">${copy.toLabel}</p>
        <p class="envelope-art__to-name">${content.meta.recipientName}</p>
      </div>
      <div class="envelope-art__letter" aria-hidden="true"></div>
      <div class="envelope-art__flap" aria-hidden="true"></div>
      <button type="button" class="envelope-art__seal" aria-label="${copy.buttonLabel}">${SEAL_ICON}</button>
    </div>
  `;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn--primary reveal in-view reveal-delay-1';
  button.textContent = copy.buttonLabel;

  function breakSeal() {
    if (art.classList.contains('is-open')) return;
    art.classList.add('is-open');
    button.disabled = true;
    setTimeout(() => {
      el.classList.add('is-hidden');
      onOpen?.();
    }, 700);
  }

  button.addEventListener('click', breakSeal);
  art.querySelector('.envelope-art__seal')?.addEventListener('click', breakSeal);

  el.append(art, button);
  return el;
}
