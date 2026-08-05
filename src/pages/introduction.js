import { content } from '../data/content.js';
import { createChapterPage } from '../components/page.js';

export function createIntroductionPage() {
  const copy = content.pages.introduction;
  return createChapterPage({
    id: 'introduction',
    modifier: 'peach',
    chapterLabel: 'Chapter One',
    pageNumber: 1,
    title: copy.title,
    paragraphs: copy.paragraphs,
  });
}
