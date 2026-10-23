import { notFound } from 'next/navigation';
import { PageHero } from '@/components/page-hero';
import { ContentArtwork } from '@/components/artwork';
import { EditorialBody } from '@/components/editorial-body';
import { CallToAction } from '@/components/call-to-action';
import { ButtonLink } from '@/components/ui/button';
import { CarePacks } from '@/components/care-packs';
import { getProgram, programs } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return programs.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  return program ? pageMetadata(program.eyebrow, program.summary, `/our-work/${program.slug}`) : {};
}
export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  return <><div className="wrap breadcrumb"><ButtonLink href="/our-work" variant="text" arrow="←">Back to our work</ButtonLink></div><PageHero eyebrow={`${program.eyebrow} · ${program.status}`} title={program.title} description={program.summary} aside={<ContentArtwork illustration={program.illustration} tone={program.tone} image={program.image} />} /><div className="wrap article-layout"><aside><p className="eyebrow">PROGRAMME STATUS</p><p>{program.status}</p><p>Nigeria · Proposed pilot</p><ButtonLink href="/contact" variant="text">Discuss getting involved</ButtonLink></aside><EditorialBody sections={program.sections} /></div>{program.slug === 'first-steps-care-packs' && <CarePacks />}<CallToAction /></>;
}
