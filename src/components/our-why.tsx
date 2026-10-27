import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/ui/icon';
import { MediaFrame } from '@/components/media-frame';
import { evidenceReviewedAt, researchSources, whyStatistics, type ResearchSourceId } from '@/lib/evidence';
import { whyPhotos } from '@/lib/media';
import { ExternalLink } from '@/components/ui/external-link';

function SourceLink({ source, children }: { source: ResearchSourceId; children: ReactNode }) {
  return <ExternalLink className="source-link" href={researchSources[source].url}>{children}</ExternalLink>;
}

export function OurWhy() {
  return <section id="why" className="section why-section" aria-labelledby="why-title"><div className="wrap">
    <SectionHeading eyebrow="OUR WHY" title="The first days deserve more care." id="why-title">A new baby’s health and a mother’s wellbeing belong in the same conversation.</SectionHeading>
    <div className="why-intro"><p>Welcoming a baby should come with warmth, everyday essentials, and someone to turn to. In Nigeria, the gaps in maternal and newborn health are serious. Families need skilled care and clear information, but they also need support for daily life.</p><p>WHO identifies poverty, unequal access to services, and gaps in the quality of care as barriers to maternal health. For a family, those pressures can sit alongside the immediate worry of finding everyday essentials for a new baby. <SourceLink source="maternalCare">Read WHO’s explanation.</SourceLink></p></div>
    <div className="why-stats">{whyStatistics.map(stat => <article className="why-stat" key={stat.source}>
      <p className="why-stat-value">{stat.value}</p><p className="why-stat-unit">{stat.unit}</p><p>{stat.label}</p><SourceLink source={stat.source}>{stat.source === 'postnatal' ? 'WHO guidance, 2022' : `Nigeria data: ${stat.source === 'maternal' ? '2023' : '2024'}`}</SourceLink>
    </article>)}</div>
    <p className="evidence-note">The mortality figures are national estimates, with different years and denominators. They describe the need for care in Nigeria. The six-week figure describes WHO guidance.</p>
    <MediaFrame image={whyPhotos.warmth} className="research-photo" />
    <div className="why-care-grid">
      <article><span className="eyebrow">WARMTH & EVERYDAY CARE</span><h3>Small needs are real needs.</h3><p>WHO includes thermal protection, hygienic skin and cord care, feeding support, and assessment by health workers in essential newborn care. Clothing, blankets, and clean changing essentials belong to the everyday routines around that care. <SourceLink source="essentialCare">Essential newborn care.</SourceLink></p></article>
      <article><span className="eyebrow">CARE FOR MUM, TOO</span><h3>Recovery deserves attention.</h3><p>WHO’s postnatal guidance addresses physical recovery, breastfeeding counselling, mental health, and support from partners and families. A mother’s comfort, rest, and ability to ask for help matter alongside her baby’s needs. <SourceLink source="postnatal">Postnatal care guidance.</SourceLink></p></article>
      <article><span className="eyebrow">INFORMATION & CONNECTION</span><h3>Support should be easy to reach.</h3><div><p>Feeding can take patience and skilled help. WHO and UNICEF recommend breastfeeding support, and WHO highlights the role of trained health workers in helping families overcome difficulties. <SourceLink source="feeding">Feeding support.</SourceLink></p><p>Safer-sleep guidance belongs alongside useful essentials: place babies on their backs for every sleep, use a firm, flat sleep surface, and keep loose bedding and soft objects out. These steps can reduce the risk of sudden infant death syndrome (SIDS) and other sleep-related deaths. <SourceLink source="safeSleep">Read the safer-sleep guidance.</SourceLink></p></div></article>
      <article><span className="eyebrow">EMOTIONAL WELLBEING</span><h3>No one should feel forgotten.</h3><p>WHO recognises low social support and extreme stress among the factors that can increase the risk of maternal mental health difficulties. Listening without judgement, offering practical help, and making space to seek professional support are part of caring for a family. <SourceLink source="mentalHealth">Maternal mental health.</SourceLink></p></article>
    </div>
    <div className="why-response"><div><p className="eyebrow">WHERE ROOTEDRIBBONS FITS</p><h3>Practical care, alongside health services.</h3></div><div><p>We focus on maternal and baby essentials, local community sessions, and connections to local services. This sits alongside skilled maternity and newborn care, while health workers provide clinical assessment and treatment.</p></div></div>
  </div></section>;
}

export function ResearchSources() {
  return <section className="research-section wrap" aria-label="Research and sources">
    <details className="research-sources"><summary>Read the research & sources <Icon name="plus" /></summary><div className="research-source-body"><p>Evidence reviewed <time dateTime={evidenceReviewedAt}>24 October 2026</time>. National mortality estimates can be revised as new evidence becomes available.</p><ol>{Object.entries(researchSources).map(([id, source]) => <li key={id}><ExternalLink href={source.url}>{source.title}</ExternalLink><span>{source.publisher}</span><p>{source.detail}</p></li>)}</ol></div></details>
  </section>;
}
