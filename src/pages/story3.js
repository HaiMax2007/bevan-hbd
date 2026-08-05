import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createStory3Page() {
  const copy = content.pages.story3;
  return createChapterPage({
    id: 'story-3',
    modifier: 'peach',
    chapterLabel: 'Chapter Four',
    pageNumber: 4,
    title: copy.title,
    paragraphs: copy.paragraphs,
  });
}
