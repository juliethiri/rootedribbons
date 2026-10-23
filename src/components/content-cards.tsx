import Link from 'next/link';
import { ContentArtwork } from '@/components/artwork';
import type { Program, Story } from '@/lib/content';

export function ProgramCard({ program }: { program: Program }) {
  return <article className="editorial-card"><Link href={`/our-work/${program.slug}`} className="card-art-link" aria-label={`Explore ${program.eyebrow}`}><ContentArtwork illustration={program.illustration} tone={program.tone} image={program.image} /></Link><div className="editorial-card-copy"><p className="eyebrow">{program.number} / {program.eyebrow}</p><h3><Link href={`/our-work/${program.slug}`}>{program.title}</Link></h3><p>{program.summary}</p><div className="card-bottom"><span className="status-label"><span className="status-dot" />{program.status}</span><Link href={`/our-work/${program.slug}`} aria-label={`Read about ${program.eyebrow}`}><span aria-hidden="true">↗</span></Link></div></div></article>;
}

export function StoryCard({ story }: { story: Story }) {
  return <article className="editorial-card story-card"><Link href={`/stories/${story.slug}`} className="card-art-link" aria-label={`Read ${story.title}`}><ContentArtwork illustration={story.illustration} tone={story.tone} image={story.image} /></Link><div className="editorial-card-copy"><p className="eyebrow">{story.category} <span aria-hidden="true">·</span> {story.readTime}</p><h3><Link href={`/stories/${story.slug}`}>{story.title}</Link></h3><p>{story.excerpt}</p><Link className="text-link" href={`/stories/${story.slug}`}>Read the story <span aria-hidden="true">↗</span></Link></div></article>;
}
