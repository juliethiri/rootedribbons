import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/ui/icon';

type ButtonLinkProps = ComponentProps<typeof Link> & {
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'text';
  // Only a functional back control may opt into an arrow.
  arrow?: '←';
};

export function ButtonLink({ children, variant = 'solid', arrow, className = '', ...props }: ButtonLinkProps) {
  return <Link className={`button button-${variant} ${className}`} {...props}>{children}{arrow && <Icon name="arrow-left" />}</Link>;
}
