import './styles/main.css';
import { content } from './data/content.js';
import { createParticles } from './components/particles.js';
import { observeReveal } from './components/revealOnScroll.js';
import { createProgressNav } from './components/progressIndicator.js';
import { createMusicPlayer } from './components/musicPlayer.js';
import {
  createWelcomeSection,
  createBeginningSection,
  createMemoriesSection,
  createAppreciationSection,
  createLookingForwardSection,
  createBirthdaySection,
} from './sections/index.js';

document.title = content.meta.siteTitle;

const app = document.getElementById('app');

// Ambient particles drifting behind the whole page.
createParticles({ count: 16 });

// The story itself, in fixed narrative order.
const scroll = document.createElement('main');
scroll.className = 'app-scroll';
scroll.append(
  createBeginningSection(),
  createMemoriesSection(),
  createAppreciationSection(),
  createLookingForwardSection(),
  createBirthdaySection()
);
app.appendChild(scroll);

// Floating music control, present but silent until the visitor starts.
const music = createMusicPlayer(content.music);
app.appendChild(music.element);

// Dot navigation for the five story sections (Welcome is a gate, not a page).
const progressNav = createProgressNav([
  { id: 'beginning', label: 'The Beginning' },
  { id: 'memories', label: 'Memories' },
  { id: 'appreciation', label: 'Appreciation' },
  { id: 'looking-forward', label: 'Looking Forward' },
  { id: 'birthday', label: 'Happy Birthday' },
]);
app.appendChild(progressNav);

// Scroll is locked until the visitor deliberately begins the experience —
// this is also the user gesture that unlocks audio playback.
document.body.style.overflow = 'hidden';

const welcome = createWelcomeSection({
  onStart() {
    document.body.style.overflow = '';
    music.start();
    document.getElementById('beginning')?.scrollIntoView({ behavior: 'auto' });
  },
});
app.appendChild(welcome);

observeReveal(document);
