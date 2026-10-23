import type { ContentSection } from '@/lib/content';

export function EditorialBody({ sections }: { sections: ContentSection[] }) {
  return <div className="editorial-body">{sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((text) => <p key={text}>{text}</p>)}{section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}</div>;
}
