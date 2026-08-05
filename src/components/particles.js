const DEFAULT_SYMBOLS = ['♥', '❀', '✦'];
const DEFAULT_COLORS = ['var(--color-rose)', 'var(--color-rose-deep)', 'var(--color-lavender)'];

/**
 * Creates a layer of gently floating hearts/petals for ambience.
 * Skips entirely when the visitor prefers reduced motion.
 *
 * @param {Object} options
 * @param {HTMLElement} [options.container] - defaults to document.body (fixed, page-wide)
 * @param {number} [options.count] - number of particles
 * @param {string[]} [options.symbols]
 * @param {boolean} [options.local] - if true, layer is positioned absolute within container
 *   instead of fixed to the viewport (used for a denser burst inside one section)
 */
export function createParticles({
  container,
  count = 16,
  symbols = DEFAULT_SYMBOLS,
  local = false,
} = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  const layer = document.createElement('div');
  layer.className = local ? 'particles-layer particles-layer--local' : 'particles-layer';
  layer.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const duration = (Math.random() * 8 + 12).toFixed(1); // 12s - 20s
    const size = (Math.random() * 1 + 0.8).toFixed(2); // 0.8rem - 1.8rem

    particle.style.setProperty('--x', `${Math.random() * 100}%`);
    particle.style.setProperty('--size', `${size}rem`);
    particle.style.setProperty('--duration', `${duration}s`);
    particle.style.setProperty('--delay', `${(-Math.random() * duration).toFixed(1)}s`);
    particle.style.setProperty('--drift', `${(Math.random() * 160 - 80).toFixed(0)}px`);
    particle.style.setProperty('--spin', `${(Math.random() * 90 - 45).toFixed(0)}deg`);
    particle.style.setProperty('--particle-opacity', (Math.random() * 0.35 + 0.35).toFixed(2));
    particle.style.setProperty(
      '--particle-color',
      DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)]
    );

    layer.appendChild(particle);
  }

  (container || document.body).appendChild(layer);
  return layer;
}
