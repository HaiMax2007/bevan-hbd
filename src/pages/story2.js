import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createStory2Page() {
  const copy = content.pages.story2;
  return createChapterPage({
    id: 'story-2',
    modifier: 'lavender',
    chapterLabel: 'Chapter Three',
    pageNumber: 3,
    title: copy.title,
    paragraphs: copy.paragraphs,
  });
}
