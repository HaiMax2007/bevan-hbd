import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createMemoriesPage() {
  const copy = content.pages.memories;
  return createChapterPage({
    id: 'memories',
    modifier: 'rose',
    chapterLabel: 'Chapter Five',
    pageNumber: 5,
    title: copy.title,
    paragraphs: copy.paragraphs,
    media: copy.media,
  });
}
