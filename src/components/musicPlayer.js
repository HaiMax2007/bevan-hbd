const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';

/**
 * Floating play/pause button backed by a looping <audio> element.
 * Never autoplays on its own — call `.start()` from within a user
 * interaction handler (e.g. the cover's "Open the Book" button) to begin
 * playback.
 */
export function createMusicPlayer({ src, defaultVolume = 0.35 } = {}) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = defaultVolume;
  audio.preload = 'auto';
  const baseVolume = defaultVolume;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-toggle';
  button.innerHTML = ICON_PLAY;
  button.setAttribute('aria-label', 'Play music');

  function setPlayingState(isPlaying) {
    button.classList.toggle('is-playing', isPlaying);
    button.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
    button.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
  }

  async function play() {
    try {
      await audio.play();
      setPlayingState(true);
    } catch {
      // Playback blocked (missing file, or browser autoplay policy) — stay paused.
      setPlayingState(false);
    }
  }

  function pause() {
    audio.pause();
    setPlayingState(false);
  }

  button.addEventListener('click', () => {
    if (audio.paused) {
      play();
    } else {
      pause();
    }
  });

  /**
   * Gently fades the music to silence over `duration` ms, for the book's
   * closing sequence — the soundtrack doesn't cut off, it settles, the same
   * way the last page of the book settles into place.
   */
  function fadeOut(duration = 1500) {
    return new Promise((resolve) => {
      if (audio.paused || audio.volume <= 0) {
        resolve();
        return;
      }
      const steps = 30;
      const stepTime = duration / steps;
      const startVolume = audio.volume;
      let step = 0;
      const interval = setInterval(() => {
        step += 1;
        audio.volume = Math.max(0, startVolume * (1 - step / steps));
        if (step >= steps) {
          clearInterval(interval);
          pause();
          audio.volume = baseVolume;
          resolve();
        }
      }, stepTime);
    });
  }

  return { element: button, audio, start: play, fadeOut };
}
