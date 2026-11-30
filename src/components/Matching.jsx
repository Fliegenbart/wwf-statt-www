import { Section, Reveal, Note } from './ui';

export default function Matching() {
  return (
    <Section
      id="verdoppeln"
      tone="ink"
      path="verdoppeln"
      title="Aus 25 Euro werden 50."
      intro="Matching macht aus einer Unternehmenszusage einen Anreiz für jede einzelne Privatspende."
    >
      <Reveal>
        <div
          className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3 sm:gap-5"
          role="img"
          aria-label="Rechenbeispiel: 25 Euro Privatspende plus 25 Euro Matching-Beitrag ergeben 50 Euro für den WWF."
        >
          <div className="bg-ink-card border border-ink-line rounded-2xl p-6 sm:p-8">
            <p className="font-heading font-bold text-signal text-6xl md:text-7xl leading-none whitespace-nowrap">25 €</p>
            <p className="mt-4 text-lg">Privatspende</p>
          </div>
          <p className="self-center text-center text-3xl text-soft" aria-hidden="true">+</p>
          <div className="bg-ink-card border border-ink-line rounded-2xl p-6 sm:p-8">
            <p className="font-heading font-bold text-signal text-6xl md:text-7xl leading-none whitespace-nowrap">25 €</p>
            <p className="mt-4 text-lg">Matching-Beitrag</p>
          </div>
          <p className="self-center text-center text-3xl text-soft" aria-hidden="true">=</p>
          <div className="bg-signal text-ink rounded-2xl p-6 sm:p-8">
            <p className="font-heading font-bold text-6xl md:text-7xl leading-none whitespace-nowrap">50 €</p>
            <p className="mt-4 text-lg font-semibold">für den WWF</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-10 text-lg md:text-xl max-w-4xl">
          Garantierter Basisbeitrag plus zusätzlicher Matching-Topf. Sobald das Limit
          erreicht ist, endet die Verdopplung; Spenden bleiben möglich.
        </p>
      </Reveal>

      <Note tone="ink">
        Beispiel: 1:1-Matching, sofern der vom Unternehmen zugesagte Topf noch nicht
        ausgeschöpft ist.
      </Note>
    </Section>
  );
}
