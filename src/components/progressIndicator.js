/**
 * Builds a dot-per-section progress nav and keeps it synced to the
 * section currently in view. Clicking a dot scrolls to that section.
 *
 * @param {{ id: string, label: string }[]} sections
 */
export function createProgressNav(sections) {
  const nav = document.createElement('nav');
  nav.className = 'progress-nav';
  nav.setAttribute('aria-label', 'Story progress');

  const dots = sections.map(({ id, label }) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'progress-dot';
    dot.setAttribute('aria-label', `Go to ${label}`);
    dot.addEventListener('click', () => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
    nav.appendChild(dot);
    return dot;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = sections.findIndex((s) => s.id === entry.target.id);
        if (index === -1) return;
        dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach(({ id }) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  return nav;
}
