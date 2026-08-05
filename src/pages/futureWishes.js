import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createFutureWishesPage() {
  const copy = content.pages.futureWishes;
  return createChapterPage({
    id: 'future-wishes',
    modifier: 'peach',
    chapterLabel: 'Chapter Seven',
    pageNumber: 7,
    title: copy.title,
    paragraphs: copy.paragraphs,
  });
}
