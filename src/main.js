import './styles/main.css';
import { content } from './data/content.js';
import { createParticles } from './components/particles.js';
import { createMusicPlayer } from './components/musicPlayer.js';
import { createBook } from './components/book.js';
import { createGiftScene, createEnvelopeScene, createCoverScene } from './scenes/index.js';
import {
  createIntroductionPage,
  createStory1Page,
  createStory2Page,
  createStory3Page,
  createMemoriesPage,
  createAppreciationPage,
  createFutureWishesPage,
  createBirthdayChapterPage,
  createPersonalLetterPage,
  createEndingPage,
} from './pages/index.js';

document.title = content.meta.siteTitle;

const app = document.getElementById('app');

// Ambient particles drifting behind the whole experience.
createParticles({ count: 16 });

// Floating music control, present but silent until the cover is opened.
const music = createMusicPlayer(content.music);
app.appendChild(music.element);

// Filled in once the book shell exists (see below) — the closing page
// needs to reach it to trigger the "book closes" animation, but it's built
// before the book that will contain it.
const bookRef = {};

// The book: nine numbered chapters, then the closing page. Order here is
// the book's page order — see book.js for how `tocTitle` marks a page as a
// numbered chapter (shown in the table of contents) and `nextHint`
// overrides the page-turn control's default "Continue" label.
const book = createBook([
  { element: createIntroductionPage(), tocTitle: 'Before We Begin' },
  { element: createStory1Page(), tocTitle: 'The Beginning' },
  { element: createStory2Page(), tocTitle: 'Somewhere In Between' },
  { element: createStory3Page(), tocTitle: "Why I'm Telling You This" },
  { element: createMemoriesPage(), tocTitle: 'Memories' },
  { element: createAppreciationPage(), tocTitle: 'Appreciation' },
  { element: createFutureWishesPage(), tocTitle: 'Future Wishes', nextHint: 'One more thing' },
  { element: createBirthdayChapterPage(), tocTitle: 'Happy Birthday' },
  { element: createPersonalLetterPage(), tocTitle: 'A Letter, Just for You' },
  createEndingPage({ music, bookRef }),
]);
bookRef.element = book.element;
app.appendChild(book.element);

// The book stays closed — and page-turn navigation stays inert — until the
// gift → envelope → cover opening sequence finishes. The cover's "Open the
// Book" tap is the single gesture allowed to start audio playback under
// browser autoplay policy.
const cover = createCoverScene({
  onOpen() {
    music.start();
    book.begin();
  },
});
const envelope = createEnvelopeScene({ onOpen: () => showScene(cover) });
const gift = createGiftScene({ onOpen: () => showScene(envelope) });

function showScene(scene) {
  scene.classList.remove('is-hidden');
}

envelope.classList.add('is-hidden');
cover.classList.add('is-hidden');
app.append(gift, envelope, cover);
