import { ButtonLink } from '@/components/ui/button';

export function PilotRoadmap() {
  return <section className="pilot-section wrap section" id="pilot"><div><p className="eyebrow">SMALL BEGINNINGS. INTENTIONAL GROWTH.</p><h2>First, a hundred.<br />Then, <em>so much more.</em></h2><p className="body-copy">We’re preparing our first pilot in Nigeria, with a goal of reaching 100–200 mothers. A focused start, so we can listen, learn, and build something that lasts.</p><span className="status-label"><span className="status-dot" /> PILOT IN PREPARATION · NIGERIA</span><div className="pilot-number">100–200<span>mothers in our first pilot goal — not yet reported as reached</span></div><ButtonLink href="/our-work#impact" variant="text">How we’ll report our progress</ButtonLink></div><div className="pilot-steps">{[
    { label: 'FIRST, SHOW UP', title: 'Care, closer to home.', text: 'Work towards trusted collection points with hospitals, maternity clinics, midwives, and community organisations, alongside direct, mobile outreach.' },
    { label: 'THEN, MAKE IT FAIR', title: 'One baby. One pack.', text: 'Free distribution, never resale. A private care-station logbook is planned to help share limited supplies fairly. No hospital IDs are collected on this website.' },
    { label: 'AND KEEP GROWING', title: 'Rooted for the long run.', text: 'From month six, once the pilot works: pursue formal CAC registration, build a five-year continuity plan, and explore local chapters and sponsorship pathways.' },
  ].map((step, index) => <article key={step.title}><span className="step-number">0{index + 1}</span><div><p className="eyebrow">{step.label}</p><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></section>;
}
