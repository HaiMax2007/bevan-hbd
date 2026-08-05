/**
 * A readonly row of dots (plus a "current / total" label) showing where the
 * visitor is among the book's chapters. This is an indicator only — the
 * table of contents (see tableOfContents.js) is the one deliberate way to
 * jump to a chapter, so the navigation surface stays uncluttered.
 *
 * @param {number} total
 */
export function createPageProgress(total) {
  const nav = document.createElement('div');
  nav.className = 'page-progress';
  nav.setAttribute('role', 'status');
  nav.setAttribute('aria-live', 'polite');

  const dots = [];
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'page-progress__dot';
    dots.push(dot);
    nav.appendChild(dot);
  }

  const label = document.createElement('span');
  label.className = 'page-progress__label';
  nav.appendChild(label);

  function update(index) {
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    label.textContent = `${index + 1} / ${total}`;
    nav.setAttribute('aria-label', `Chapter ${index + 1} of ${total}`);
  }

  update(0);

  return { element: nav, update };
}
