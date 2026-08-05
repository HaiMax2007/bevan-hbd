import { content } from '../data/content.js';
import { createStorySection } from '../components/section.js';

export function createBeginningSection() {
  const copy = content.sections.beginning;
  return createStorySection({
    id: 'beginning',
    modifier: 'peach',
    title: copy.title,
    paragraphs: copy.paragraphs,
    media: copy.media,
    nextTargetId: 'memories',
    nextLabel: 'Continue',
  });
}
