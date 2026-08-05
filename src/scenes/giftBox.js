import { content } from '../data/content.js';

const GIFT_ART = `
  <svg viewBox="0 0 160 160" class="gift-box" aria-hidden="true">
    <rect class="gift-box__base" x="22" y="72" width="116" height="66" rx="8"/>
    <rect class="gift-box__ribbon-v" x="72" y="72" width="16" height="66"/>
    <g class="gift-box__lid">
      <rect x="16" y="54" width="128" height="24" rx="7"/>
      <rect class="gift-box__ribbon-v" x="72" y="54" width="16" height="24"/>
      <path d="M80 54 C 62 34, 44 34, 48 18 C 57 8, 74 22, 80 54 Z"/>
      <path d="M80 54 C 98 34, 116 34, 112 18 C 103 8, 86 22, 80 54 Z"/>
    </g>
  </svg>
`;

/**
 * Scene 1 of the opening sequence: a wrapped gift box at the center of the
 * screen. Music has not started yet — that only happens once the cover
 * (scene 3) is opened. See PROJECT_SPEC.md's "User Experience Flow".
 *
 * @param {{ onOpen: () => void }} options
 */
export function createGiftScene({ onOpen }) {
  const copy = content.scenes.gift;

  const el = document.createElement('div');
  el.className = 'scene scene--gift';
  el.id = 'scene-gift';

  const art = document.createElement('div');
  art.className = 'scene__art';
  art.innerHTML = GIFT_ART;

  const message = document.createElement('p');
  message.className = 'scene__message reveal in-view';
  message.textContent = copy.message;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn--primary reveal in-view reveal-delay-1';
  button.textContent = copy.buttonLabel;
  button.addEventListener('click', () => {
    art.querySelector('.gift-box')?.classList.add('is-opening');
    button.disabled = true;
    setTimeout(() => {
      el.classList.add('is-hidden');
      onOpen?.();
    }, 450);
  });

  el.append(art, message, button);
  return el;
}
