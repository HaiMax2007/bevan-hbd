/**
 * Watches every .reveal element under `root` and adds .in-view the first
 * time it scrolls into the viewport, triggering the fade-in-up animation.
 */
export function observeReveal(root = document) {
  const elements = root.querySelectorAll('.reveal:not(.in-view)');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  elements.forEach((el) => observer.observe(el));
}
