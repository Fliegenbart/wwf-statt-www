import { Section, Reveal, Note } from './ui';

const phases = [
  {
    when: 'Dez–Jan',
    title: 'Freigabe',
    description: 'Konzept, Vorarbeiten, Naturschutzzweck, Teilnahme und Finanzierung klären.',
  },
  {
    when: 'Jan–Feb',
    title: 'Pilot aufbauen',
    description: 'Pilotpartner gewinnen; DNS, Spendenweg und Matching abstimmen; Technik testen.',
  },
  {
    when: '15.–20.03.',
    title: 'Aktionswoche',
    description: 'Kommunikation starten, Spenden sammeln, Earth Hour als Finale.',
  },
  {
    when: 'Ab April',
    title: 'Bilanz',
    description:
      'Bestätigte Einnahmen und Kosten auswerten, Partnerfeedback, Entscheidung für 2028.',
  },
];

export default function Pilot() {
  return (
    <Section
      id="pilot"
      tone="paper"
      path="pilot"
      title="Klein starten. Jährlich wachsen."
      intro="2027 als überprüfbarer Pilot, mit klarer Entscheidung über die Fortsetzung."
    >
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {phases.map((phase, index) => (
          <li key={phase.title}>
            <Reveal
              delay={0.08 * index}
              className="h-full bg-paper-card border border-paper-line rounded-2xl p-6"
            >
              <p className="label text-deep">{phase.when}</p>
              <h3 className="text-3xl mt-4">{phase.title}</h3>
              <p className="text-mute mt-4 leading-relaxed">{phase.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Note tone="paper">
        Vorschlag für 2027: 10–25 bestehende Partner; Umfang und Termin abhängig von
        Freigaben und Ressourcen.
      </Note>
    </Section>
  );
}
