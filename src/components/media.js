/**
 * Renders a single photo or video for a story section, in one of three
 * distinct layouts so consecutive sections don't all look the same:
 *
 * - 'portrait'  — round framed medallion, like a locket photo
 * - 'cinematic' — one large full-width frame
 * - 'tilted'    — a small captioned polaroid, gently rotated
 *
 * Videos always play muted/looped/silent, like a living photo, so they
 * never compete with the background music.
 *
 * @param {Object} media
 * @param {'photo'|'video'} media.type
 * @param {string} media.src
 * @param {string} media.alt
 * @param {'portrait'|'cinematic'|'tilted'} [media.style]
 */
export function createSectionMedia(media) {
  if (!media) return null;
  const { type, src, alt, style = 'cinematic' } = media;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let el;
  if (type === 'video') {
    el = document.createElement('video');
    el.src = src;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute('aria-label', alt);
    if (prefersReducedMotion) {
      el.controls = true;
    } else {
      el.loop = true;
      el.autoplay = true;
    }
  } else {
    el = document.createElement('img');
    el.src = src;
    el.alt = alt;
    el.loading = 'lazy';
  }

  if (style === 'tilted') {
    const figure = document.createElement('figure');
    figure.className = 'section__media section__media--tilted';
    figure.appendChild(el);
    const caption = document.createElement('figcaption');
    caption.textContent = alt;
    figure.appendChild(caption);
    return figure;
  }

  const wrapper = document.createElement('div');
  wrapper.className = `section__media section__media--${style}`;
  wrapper.appendChild(el);
  return wrapper;
}
