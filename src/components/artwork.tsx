import Image from 'next/image';
import type { EditorialImage } from '@/lib/content';

export function ToteArtwork({ priority = false }: { priority?: boolean }) {
  return <div className="hero-art"><span className="art-note">A little care goes a long way.</span><svg className="note-arrow" viewBox="0 0 100 80" fill="none" aria-hidden="true"><path d="M8 4c65-8 85 29 55 62m-9-17 9 18 19-8" stroke="currentColor" strokeWidth="1.5" /></svg><Image className="tote-art" src="/assets/care-tote.svg" width={580} height={620} alt="An illustrated cotton RootedRibbons tote with a baby blanket, clothing, wipes and newborn essentials" preload={priority} /><div className="care-stamp" aria-hidden="true"><span>PACKED WITH</span><span className="stamp-heart">♡</span><span>LOVE & THE BASICS</span></div><span className="pack-tag">A little bag. A softer beginning.</span></div>;
}

export function ContentArtwork({ illustration, tone, image, className = '' }: { illustration: 'tote' | 'flower' | 'ribbon'; tone: string; image?: EditorialImage; className?: string }) {
  if (image) return <figure className={`content-art photo-art ${className}`}><Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(min-width: 1000px) 40vw, (min-width: 700px) 50vw, 100vw" />{image.credit && <figcaption>{image.credit}</figcaption>}</figure>;
  const sources = { tote: '/assets/care-tote.svg', flower: '/assets/flower.svg', ribbon: '/assets/ribbon.svg' };
  return <div className={`content-art tone-${tone} art-${illustration} ${className}`}><Image src={sources[illustration]} alt="" width={illustration === 'tote' ? 580 : 180} height={illustration === 'tote' ? 620 : 200} /><span aria-hidden="true">ROOTED IN COMMUNITY · WRAPPED IN CARE</span></div>;
}
