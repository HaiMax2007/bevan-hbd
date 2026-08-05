import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  // Serve the spec's preferred top-level assets/ folder (audio, images)
  // as static files, at root-relative URLs like /audio/background-music.mp3.
  publicDir: 'assets',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
