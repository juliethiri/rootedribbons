import Image from 'next/image';
import type { EditorialImage } from '@/lib/content';
import { ExternalLink } from '@/components/ui/external-link';

/** Documentary photographs retain linked attribution; illustrations stand alone. */
export function MediaFrame({ image, className = '', priority = false, sizes = '(min-width: 1000px) 50vw, 100vw' }: {
  image: EditorialImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const picture = <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
    sizes={sizes} preload={priority} />;
  return <figure data-image-kind={image.kind ?? 'photograph'} data-country={image.kind !== 'illustration' ? image.country : undefined} className={`photo-frame ${image.height > image.width * 1.15 ? 'photo-portrait' : ''} ${className}`}>
    {picture}
    {image.kind !== 'illustration' && <figcaption><p>{image.caption}</p><p>{image.credit}. <ExternalLink href={image.source.url}>{image.source.title}</ExternalLink>. <ExternalLink href={image.licence.url}>{image.licence.label}</ExternalLink>.</p></figcaption>}
  </figure>;
}
