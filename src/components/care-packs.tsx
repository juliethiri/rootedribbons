import { carePacks } from '@/lib/content';
import { SectionHeading } from '@/components/section-heading';
import { Icon, type IconName } from '@/components/ui/icon';

export const packIcons = {
  maternal: 'first-aid-kit',
  comfort: 't-shirt',
  sanitation: 'drop',
  guidance: 'book-open',
} as const satisfies Record<string, IconName>;

export function CarePacks() {
  return <section className="packs-section section" id="essentials"><div className="wrap">
    <SectionHeading eyebrow="ROOTEDRIBBONS CARE PACKS" title={<>The basics, <em>for the first weeks.</em></>} />
    <div className="pack-grid">{carePacks.map(pack => <article className="pack-card" key={pack.id}>
      <div className="pack-category"><span className={`category-icon tone-${pack.tone}`}><Icon name={packIcons[pack.id]} /></span><span className="eyebrow">{pack.number} / {pack.label}</span></div>
      <div className="pack-card-copy"><h3>{pack.title}</h3><p>{pack.description}</p><details><summary>Starting list <Icon name="plus" /></summary><ul>{pack.items.map(item => <li key={item}>{item}</li>)}</ul></details></div>
    </article>)}</div>
  </div></section>;
}
