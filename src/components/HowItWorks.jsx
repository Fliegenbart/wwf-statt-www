import { Section, Reveal, Note } from './ui';

const steps = [
  {
    number: '01',
    title: 'Zusage',
    description: 'Ein vom WWF freigegebenes Unternehmen sagt einen festen Naturschutzbeitrag zu.',
  },
  {
    number: '02',
    title: 'Aktivierung',
    description: 'Es richtet wwf.firma.de ein und teilt die Adresse über seine eigenen Kanäle.',
  },
  {
    number: '03',
    title: 'Spenden',
    description: 'Kund:innen, Mitarbeitende und Partner spenden direkt an den WWF.',
  },
  {
    number: '04',
    title: 'Verdoppeln',
    description:
      'Optional legt das Unternehmen zu jeder Privatspende denselben Betrag dazu, bis zum vereinbarten Limit.',
  },
];

export default function HowItWorks() {
  return (
    <Section
      id="mechanik"
      tone="ink"
      path="mechanik"
      title="Jede Firma wird zum Fundraiser."
      intro="Eine zusätzliche Adresse. Ein zugesagter Beitrag. Eine gemeinsame Aktion."
    >
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, index) => (
          <li key={step.number}>
            <Reveal
              delay={0.08 * index}
              className="h-full bg-ink-card border border-ink-line rounded-2xl p-6"
            >
              <p className="label text-signal">{step.number}</p>
              <h3 className="text-3xl mt-4">{step.title}</h3>
              <p className="text-soft mt-4 leading-relaxed">{step.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Note tone="ink">
        Die reguläre Earth-Hour-Teilnahme bleibt unabhängig von der finanziellen Beteiligung.
      </Note>
    </Section>
  );
}
