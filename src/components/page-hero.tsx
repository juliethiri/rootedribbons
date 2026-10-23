import type { ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { MediaFrame } from '@/components/media-frame';
import type { EditorialImage } from '@/lib/content';

type PageHeroProps = { eyebrow: string; title: ReactNode; description: string; aside?: ReactNode; image?: EditorialImage; action?: { href: string; label: string } };

export function PageHero({ eyebrow, title, description, aside, image, action }: PageHeroProps) {
  return <section className={`page-hero wrap ${aside || image ? 'with-aside' : ''}`}><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p>{action && <ButtonLink href={action.href}>{action.label}</ButtonLink>}</div>{(aside || image) && <div className="page-hero-aside">{image ? <MediaFrame image={image} priority /> : aside}</div>}</section>;
}
