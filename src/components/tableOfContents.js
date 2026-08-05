const ICON_BOOK =
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.2c-1.6-1.4-3.8-2.2-6.2-2.2-1 0-2 .1-2.8.4v13.4c.8-.3 1.8-.4 2.8-.4 2.4 0 4.6.8 6.2 2.2 1.6-1.4 3.8-2.2 6.2-2.2 1 0 2 .1 2.8.4V4.4c-.8-.3-1.8-.4-2.8-.4-2.4 0-4.6.8-6.2 2.2z"/><path d="M12 6.2v13.4"/></svg>';

/**
 * A small toggle (sharing the music toggle's circular-button language) that
 * opens a slide-in "contents page" panel — chapters listed with dotted
 * leaders to their page numbers, like a printed book. Selecting an entry
 * jumps straight to that chapter.
 *
 * @param {{ title: string }[]} chapters - in book order
 * @param {(index: number) => void} onSelect
 */
export function createTableOfContents(chapters, onSelect) {
  const wrapper = document.createElement('div');
  wrapper.className = 'toc';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'toc__toggle';
  toggle.innerHTML = ICON_BOOK;
  toggle.setAttribute('aria-label', 'Open table of contents');
  toggle.setAttribute('aria-expanded', 'false');

  const backdrop = document.createElement('div');
  backdrop.className = 'toc__backdrop';

  const panel = document.createElement('div');
  panel.className = 'toc__panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Table of contents');

  panel.innerHTML = '<p class="toc__heading">Contents</p>';

  const list = document.createElement('ol');
  list.className = 'toc__list';

  chapters.forEach(({ title }, index) => {
    const item = document.createElement('li');
    const entry = document.createElement('button');
    entry.type = 'button';
    entry.className = 'toc__entry';
    entry.innerHTML = `
      <span class="toc__entry-title">${title}</span>
      <span class="toc__entry-leader" aria-hidden="true"></span>
      <span class="toc__entry-page">${String(index + 1).padStart(2, '0')}</span>
    `;
    entry.addEventListener('click', () => {
      close();
      onSelect?.(index);
    });
    item.appendChild(entry);
    list.appendChild(item);
  });

  panel.appendChild(list);

  function open() {
    wrapper.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  function close() {
    wrapper.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    if (wrapper.classList.contains('is-open')) {
      close();
    } else {
      open();
    }
  });

  backdrop.addEventListener('click', close);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && wrapper.classList.contains('is-open')) close();
  });

  wrapper.append(toggle, backdrop, panel);
  return { element: wrapper, close };
}
