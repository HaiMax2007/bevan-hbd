import { content } from '../data/content.js';
import { createParticles } from '../components/particles.js';

/**
 * The emotional climax: name reveal, birthday message, and Naila's
 * closing signature. Gets its own denser particle burst and a soft
 * glow behind the name, on top of the shared section styling.
 */
export function createBirthdaySection() {
  const copy = content.sections.birthday;

  const section = document.createElement('section');
  section.id = 'birthday';
  section.className = 'section section--birthday';

  const glow = document.createElement('div');
  glow.className = 'birthday__glow';
  glow.setAttribute('aria-hidden', 'true');
  section.appendChild(glow);

  const body = document.createElement('div');
  body.className = 'section__content reveal';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'birthday__eyebrow';
  eyebrow.textContent = copy.eyebrow;
  body.appendChild(eyebrow);

  const name = document.createElement('h1');
  name.className = 'birthday__name';
  name.textContent = content.meta.recipientName;
  body.appendChild(name);

  const message = document.createElement('div');
  message.className = 'birthday__message';
  copy.message.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    message.appendChild(p);
  });
  body.appendChild(message);

  if (copy.video) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = document.createElement('video');
    video.className = 'birthday__video';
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
    body.appendChild(video);
  }

  const signature = document.createElement('div');
  signature.className = 'birthday__signature';
  const [line, name2] = copy.signatureLines;
  signature.innerHTML = `
    <p class="birthday__signature-line">${line}</p>
    <p class="birthday__signature-name">${name2} ❤️</p>
  `;
  body.appendChild(signature);

  section.appendChild(body);

  createParticles({ container: section, count: 28, local: true });

  return section;
}
