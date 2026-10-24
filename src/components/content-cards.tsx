import Link from 'next/link';
import type { Story } from '@/lib/content';

export function StoryCard({ story }: { story: Story }) {
  return <article className="editorial-card story-card"><div className="editorial-card-copy"><p className="eyebrow">{story.category} <span aria-hidden="true">·</span> {story.readTime}</p><h3><Link href={`/stories/${story.slug}`}>{story.title}</Link></h3><p>{story.excerpt}</p></div></article>;
}
