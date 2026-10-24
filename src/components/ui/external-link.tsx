import type { ComponentProps } from 'react';
import { Icon } from '@/components/ui/icon';

export function ExternalLink({ children, className = '', ...props }: Omit<ComponentProps<'a'>, 'target' | 'rel'>) {
  return <a {...props} className={`external-link ${className}`.trim()} target="_blank" rel="noopener noreferrer">{children}<Icon name="arrow-square-out" size={20} /><span className="sr-only"> (opens in a new tab)</span></a>;
}
