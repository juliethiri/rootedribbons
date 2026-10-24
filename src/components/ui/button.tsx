import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/ui/icon';
import { ContactButton } from '@/components/contact-dialog';
import { ExternalLink } from '@/components/ui/external-link';

export type PageAction = { label: string } & ({ href: string; contact?: never } | { contact: true; href?: never });

export function ActionButton({ action }: { action: PageAction }) {
  if (action.contact) return <ContactButton className="button button-solid">{action.label}</ContactButton>;
  if (/^https?:\/\//.test(action.href)) return <ExternalLink href={action.href} className="button button-solid">{action.label}</ExternalLink>;
  return <ButtonLink href={action.href}>{action.label}</ButtonLink>;
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'text';
  // Only a functional back control may opt into an arrow.
  arrow?: '←';
};

export function ButtonLink({ children, variant = 'solid', arrow, className = '', ...props }: ButtonLinkProps) {
  return <Link className={`button button-${variant} ${className}`} {...props}>{children}{arrow && <Icon name="arrow-left" />}</Link>;
}
