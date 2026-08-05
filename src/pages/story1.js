import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createStory1Page() {
  const copy = content.pages.story1;
  return createChapterPage({
    id: 'story-1',
    modifier: 'rose',
    chapterLabel: 'Chapter Two',
    pageNumber: 2,
    title: copy.title,
    paragraphs: copy.paragraphs,
    media: copy.media,
  });
}
