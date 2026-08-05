import { content } from '../data/content.js';
import { createStorySection } from '../components/section.js';

export function createLookingForwardSection() {
  const copy = content.sections.lookingForward;
  return createStorySection({
    id: 'looking-forward',
    modifier: 'peach',
    title: copy.title,
    paragraphs: copy.paragraphs,
    nextTargetId: 'birthday',
    nextLabel: 'One more thing',
  });
}
