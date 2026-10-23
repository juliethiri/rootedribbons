import Image from 'next/image';
import Link from 'next/link';

export function Brand() {
  return <Link className="brand" href="/" aria-label="RootedRibbons home"><Image src="/assets/ribbon.svg" width={44} height={42} alt="" /><span>RootedRibbons<small>NURTURING FIRST STEPS</small></span></Link>;
}
