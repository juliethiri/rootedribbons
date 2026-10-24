import { Brand } from '@/components/brand';
import { Navigation } from '@/components/navigation';

export function Header() {
  return <header className="site-header"><Brand priority /><Navigation /></header>;
}
