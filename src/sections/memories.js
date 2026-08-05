import { content } from '../data/content.js';
import { createStorySection } from '../components/section.js';

export function createMemoriesSection() {
  const copy = content.sections.memories;
  return createStorySection({
    id: 'memories',
    modifier: 'rose',
    title: copy.title,
    paragraphs: copy.paragraphs,
    media: copy.media,
    nextTargetId: 'appreciation',
    nextLabel: 'Continue',
  });
}
