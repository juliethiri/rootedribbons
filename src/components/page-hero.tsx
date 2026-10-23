import type { ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/button';

type PageHeroProps = { eyebrow: string; title: ReactNode; description: string; aside?: ReactNode; action?: { href: string; label: string } };

export function PageHero({ eyebrow, title, description, aside, action }: PageHeroProps) {
  return <section className={`page-hero wrap ${aside ? 'with-aside' : ''}`}><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p>{action && <ButtonLink href={action.href}>{action.label}</ButtonLink>}</div>{aside && <div className="page-hero-aside">{aside}</div>}</section>;
}
