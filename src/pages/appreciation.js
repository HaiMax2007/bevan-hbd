import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createAppreciationPage() {
  const copy = content.pages.appreciation;
  return createChapterPage({
    id: 'appreciation',
    modifier: 'lavender',
    chapterLabel: 'Chapter Six',
    pageNumber: 6,
    title: copy.title,
    paragraphs: copy.paragraphs,
    media: copy.media,
  });
}
