import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type ButtonLinkProps = ComponentProps<typeof Link> & {
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'text';
  arrow?: string;
};

export function ButtonLink({ children, variant = 'solid', arrow = '↗', className = '', ...props }: ButtonLinkProps) {
  return <Link className={`button button-${variant} ${className}`} {...props}>{children}{arrow && <span aria-hidden="true">{arrow}</span>}</Link>;
}
