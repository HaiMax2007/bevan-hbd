import { content } from '../data/content.js';
import { createStorySection } from '../components/section.js';

export function createAppreciationSection() {
  const copy = content.sections.appreciation;
  return createStorySection({
    id: 'appreciation',
    modifier: 'lavender',
    title: copy.title,
    paragraphs: copy.paragraphs,
    media: copy.media,
    nextTargetId: 'looking-forward',
    nextLabel: 'Continue',
  });
}
