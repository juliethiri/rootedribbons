import type { ContentSection } from '@/lib/content';
import { MediaFrame } from '@/components/media-frame';
import { ExternalLink } from '@/components/ui/external-link';

export function EditorialBody({ sections }: { sections: ContentSection[] }) {
  return <div className="editorial-body">{sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((text) => <p key={text}>{text}</p>)}{section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}{section.sources?.map((source) => <p key={source.url}><ExternalLink href={source.url} className="source-link">{source.title}</ExternalLink></p>)}{section.image && <MediaFrame image={section.image} className="story-body-photo" />}</section>)}</div>;
}
