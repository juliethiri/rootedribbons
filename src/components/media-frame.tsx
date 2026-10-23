import Image, { getImageProps } from 'next/image';
import type { EditorialImage } from '@/lib/content';

/** All temporary media is local and visibly identified, including when cropped. */
export function MediaFrame({ image, mobileImage, caption, className = '', priority = false }: {
  image: EditorialImage;
  mobileImage?: EditorialImage;
  caption?: string;
  className?: string;
  priority?: boolean;
}) {
  const placeholder = image.src.startsWith('/media/placeholders/') || mobileImage?.src.startsWith('/media/placeholders/');
  const mobile = mobileImage ? getImageProps({ ...mobileImage, sizes: '100vw' }).props : undefined;
  const picture = <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
    sizes={mobileImage ? '100vw' : '(min-width: 1000px) 50vw, 100vw'} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />;
  return <figure className={`media-frame ${className}`}>
    {mobile ? <picture><source media="(max-width: 699px)" srcSet={mobile.srcSet || mobile.src} sizes="100vw" />{picture}</picture> : picture}
    {placeholder && <span className="media-label">Image placeholder · Photography to follow</span>}
    {(caption || image.credit) && <figcaption>{caption || image.credit}</figcaption>}
  </figure>;
}
