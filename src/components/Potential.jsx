import { Section, Reveal, Note } from './ui';
import { earthHour2026 } from '../config';

export default function Potential() {
  return (
    <Section
      id="potenzial"
      tone="paper"
      path="potenzial"
      title="Die Reichweite ist schon da."
      intro="Die Earth Hour mobilisiert jedes Jahr Menschen, Städte und Unternehmen."
    >
      <Reveal>
        <dl className="grid sm:grid-cols-2 gap-8 sm:gap-0 sm:divide-x divide-paper-line">
          <div className="sm:pr-10 flex flex-col-reverse">
            <dt className="mt-3 text-lg">Unternehmen in Deutschland</dt>
            <dd className="font-heading font-bold text-deep text-7xl md:text-8xl leading-none">
              {earthHour2026.companies}
            </dd>
          </div>
          <div className="sm:pl-10 flex flex-col-reverse">
            <dt className="mt-3 text-lg">Städte und Gemeinden</dt>
            <dd className="font-heading font-bold text-deep text-7xl md:text-8xl leading-none">
              {earthHour2026.cities}
            </dd>
          </div>
        </dl>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-12 bg-mint rounded-xl px-6 py-5 font-heading font-bold text-2xl md:text-3xl leading-snug">
          Was wäre, wenn die Unternehmen zusätzlich ihre eigenen Kanäle für das
          Fundraising des WWF öffnen?
        </p>
      </Reveal>

      <Note tone="paper">Beteiligung an der Earth Hour 2026. Quelle: {earthHour2026.source}.</Note>
    </Section>
  );
}
