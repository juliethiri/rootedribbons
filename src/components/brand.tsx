import Link from 'next/link';
import Image from 'next/image';

export function Brand({ priority = false }: { priority?: boolean }) {
  return <Link className="brand" href="/" aria-label="RootedRibbons home"><Image className="brand-logo" src="/brand/rooted-ribbons-green.svg" alt="Rooted Ribbons" width={761} height={282} sizes="(max-width: 359px) 118px, (max-width: 1099px) 132px, 150px" priority={priority} /></Link>;
}
