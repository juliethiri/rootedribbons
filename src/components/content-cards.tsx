import Link from 'next/link';
import { MediaFrame } from '@/components/media-frame';
import type { Program, Story } from '@/lib/content';

export function ProgramCard({ program }: { program: Program }) {
  return <article className="editorial-card"><Link href={`/our-work/${program.slug}`} className="card-art-link" aria-label={`Explore ${program.eyebrow}`}><MediaFrame className="content-art" image={program.image} /></Link><div className="editorial-card-copy"><p className="eyebrow">{program.number} / {program.eyebrow}</p><h3><Link href={`/our-work/${program.slug}`}>{program.title}</Link></h3><p>{program.summary}</p><div className="card-bottom"><span className="status-label"><span className="status-dot" />{program.status}</span><Link className="text-link" href={`/our-work/${program.slug}`} aria-label={`Explore programme: ${program.eyebrow}`}>Explore programme</Link></div></div></article>;
}

export function StoryCard({ story }: { story: Story }) {
  return <article className="editorial-card story-card"><Link href={`/stories/${story.slug}`} className="card-art-link" aria-label={`Read ${story.title}`}><MediaFrame className="content-art" image={story.image} /></Link><div className="editorial-card-copy"><p className="eyebrow">{story.category} <span aria-hidden="true">·</span> {story.readTime}</p><h3><Link href={`/stories/${story.slug}`}>{story.title}</Link></h3><p>{story.excerpt}</p><Link className="text-link" href={`/stories/${story.slug}`}>Read the story</Link></div></article>;
}
