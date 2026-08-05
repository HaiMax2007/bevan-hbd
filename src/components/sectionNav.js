/**
 * Small "Next" affordance pinned to the bottom of a section, so the
 * story can be advanced by pressing a button instead of scrolling.
 */
export function createSectionNextButton(targetId, label = 'Next') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'section-next';
  button.innerHTML = `<span>${label}</span><span class="section-next__arrow" aria-hidden="true">↓</span>`;
  button.addEventListener('click', () => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  });
  return button;
}
