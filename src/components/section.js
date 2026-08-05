import { createSectionNextButton } from './sectionNav.js';
import { createSectionMedia } from './media.js';

/**
 * Shared builder for the four narrative-body sections (Beginning, Memories,
 * Appreciation, Looking Forward), which all share the same eyebrow/title/
 * paragraphs/next-button layout. Welcome and Birthday have bespoke layouts
 * and are built directly in their own modules.
 *
 * @param {Object} options
 * @param {string} options.id
 * @param {'peach'|'rose'|'lavender'} options.modifier - background tint
 * @param {string} [options.eyebrow]
 * @param {string} options.title
 * @param {string[]} options.paragraphs
 * @param {{type: 'photo'|'video', src: string, alt: string, style?: 'portrait'|'cinematic'|'tilted'}} [options.media] -
 *   optional single photo/video for this section, see createSectionMedia for the layout styles
 * @param {string} [options.nextTargetId] - id of the following section
 * @param {string} [options.nextLabel]
 */
export function createStorySection({
  id,
  modifier,
  eyebrow,
  title,
  paragraphs,
  media,
  nextTargetId,
  nextLabel = 'Continue',
}) {
  const section = document.createElement('section');
  section.id = id;
  section.className = `section section--${modifier}`;

  const body = document.createElement('div');
  body.className = 'section__content reveal';

  if (eyebrow) {
    const eyebrowEl = document.createElement('p');
    eyebrowEl.className = 'section__eyebrow';
    eyebrowEl.textContent = eyebrow;
    body.appendChild(eyebrowEl);
  }

  const titleEl = document.createElement('h2');
  titleEl.className = 'section__title';
  titleEl.textContent = title;
  body.appendChild(titleEl);

  paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    body.appendChild(p);
  });

  const mediaEl = createSectionMedia(media);
  if (mediaEl) body.appendChild(mediaEl);

  section.appendChild(body);

  if (nextTargetId) {
    section.appendChild(createSectionNextButton(nextTargetId, nextLabel));
  }

  return section;
}
