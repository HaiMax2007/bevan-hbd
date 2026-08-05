const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';

/**
 * Floating play/pause button backed by a looping <audio> element.
 * Never autoplays on its own — call `.start()` from within a user
 * interaction handler (e.g. the Welcome "Start" button) to begin playback.
 */
export function createMusicPlayer({ src, defaultVolume = 0.35 } = {}) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = defaultVolume;
  audio.preload = 'auto';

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

  return { element: button, audio, start: play };
}
