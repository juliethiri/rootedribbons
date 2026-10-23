import { PageHero } from '@/components/page-hero';
import { CarePacks } from '@/components/care-packs';
import { PilotRoadmap } from '@/components/pilot-roadmap';
import { SectionHeading } from '@/components/section-heading';
import { ProgramCard } from '@/components/content-cards';
import { StarterCalculator } from '@/components/starter-calculator';
import { Budget } from '@/components/budget';
import { CallToAction } from '@/components/call-to-action';
import { programs } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Our work', 'Explore the RootedRibbons care-pack blueprint, Nigeria pilot, care-station plans, supplier budgets, and transparent reporting approach.', '/our-work');

export default function OurWork() {
  return <>
    <PageHero eyebrow="OUR WORK · NIGERIA" title={<>Real essentials.<br /><em>A softer beginning.</em></>} description="A practical safety net for the first days of a new life. Here’s what we’re planning, how we intend to deliver it, and what the numbers mean." />
    <CarePacks />
    <PilotRoadmap />
    <section className="section surface"><div className="wrap">
      <SectionHeading eyebrow="THE WORK WE’RE BUILDING" title={<>A pack is <em>only the beginning.</em></>} />
      <div className="three-grid">{programs.map(program => <ProgramCard key={program.slug} program={program} />)}</div>
    </div></section>
    <section id="impact" className="section wrap impact-section">
      <SectionHeading eyebrow="GOALS ARE NOT RESULTS" title={<>Trust starts with <em>being clear.</em></>}>We will publish verified results as the pilot operates. No distribution or health-outcome figures have been reported yet.</SectionHeading>
      <div className="three-grid impact-grid">
        <article><span className="eyebrow">PILOT GOAL</span><strong>100–200</strong><p>Mothers we aim to reach. A target, not an achieved result.</p></article>
        <article><span className="eyebrow">DISTRIBUTION RESULTS</span><strong>Not yet reported</strong><p>Verified pack counts and distribution information will be shared when available.</p></article>
        <article><span className="eyebrow">HEALTH OUTCOMES</span><strong>Not yet measured</strong><p>We will not equate packs distributed with lives saved or assume a change in mortality.</p></article>
      </div>
      <div className="reporting-note"><h3>What transparent reporting will look like.</h3><p>We intend to distinguish planned budgets from actual spend, record verified distribution totals, and share what we learn. Any future family stories or photography should be shared with informed permission. A first pilot report is not yet available.</p></div>
    </section>
    <section className="calculator-section"><div className="wrap calculator-layout">
      <div><p className="eyebrow">UNDERSTAND THE COST OF THE BASICS</p><h2>Care, considered.<br /><em>Numbers, explained.</em></h2><p>The quoted starter set is a practical starting point: 10 Maya small diapers and 40 Softcare wipes. Use the calculator to explore the supply budget.</p><p>This tool does not take payments. We are not accepting financial donations yet.</p></div>
      <StarterCalculator />
    </div></section>
    <Budget />
    <CallToAction />
  </>;
}
