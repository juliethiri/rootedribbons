import { carePacks } from '@/lib/content';
import { SectionHeading } from '@/components/section-heading';
import { Icon, type IconName } from '@/components/ui/icon';

export const packIcons = {
  delivery: 'first-aid-kit',
  comfort: 't-shirt',
  sanitation: 'drop',
  guidance: 'book-open',
} as const satisfies Record<string, IconName>;

export function CarePacks() {
  return <section className="packs-section section" id="care-packs"><div className="wrap">
    <SectionHeading eyebrow="THE ROOTEDRIBBONS CARE PACK" title={<>The basics, <em>beautifully considered.</em></>}>Practical support for the first days.<br />Thoughtfully packed. Freely given.</SectionHeading>
    <div className="pack-grid">{carePacks.map(pack => <article className="pack-card" key={pack.id}>
      <div className="pack-category"><span className={`category-icon tone-${pack.tone}`}><Icon name={packIcons[pack.id]} /></span><span className="eyebrow">{pack.number} / {pack.label}</span></div>
      <div className="pack-card-copy"><h3>{pack.title}</h3><p>{pack.description}</p><details><summary>What’s inside <Icon name="plus" /></summary><ul>{pack.items.map(item => <li key={item}>{item}</li>)}</ul></details></div>
    </article>)}</div>
    <p className="section-note">Our full-pack blueprint, not confirmed pilot contents. Supplies depend on availability. Clinical items and educational guidance will be reviewed with qualified local health partners.</p>
  </div></section>;
}
