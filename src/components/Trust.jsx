import { Section, Reveal, Note } from './ui';

const rules = [
  {
    title: 'Auswahl',
    description:
      'Pilot mit bestehenden, erneut freigegebenen WWF-Partnern. Ausschlusskriterien gelten uneingeschränkt.',
  },
  {
    title: 'Transparenz',
    description:
      'Bestätigte Beiträge, private Spenden und Matching getrennt ausweisen. Keine pauschalen Umweltversprechen.',
  },
  {
    title: 'Recht',
    description:
      'Spende, Sponsoring und Lizenz vorab klar trennen. Teilnehmerdarstellung und Verlinkung nur nach Freigabe.',
  },
];

export default function Trust() {
  return (
    <Section
      id="vertrauen"
      tone="ink"
      path="vertrauen"
      title="Ein Beitrag ist kein Nachhaltigkeitssiegel."
      intro="Der WWF entscheidet über die Teilnahme, den Naturschutzzweck und die Markenverwendung."
    >
      <dl className="border-t border-ink-line">
        {rules.map((rule, index) => (
          <Reveal
            key={rule.title}
            delay={0.08 * index}
            className="grid md:grid-cols-[14rem_1fr] gap-2 md:gap-8 py-6 border-b border-ink-line"
          >
            <dt className="font-heading font-bold text-signal text-3xl">{rule.title}</dt>
            <dd className="text-lg leading-relaxed">{rule.description}</dd>
          </Reveal>
        ))}
      </dl>

      <Note tone="ink">
        Grundlage: WWF-Leitlinien zur Unternehmens- und Finanzmarktarbeit (26.10.2026) und
        Unternehmensspenden-Richtlinien.
      </Note>
    </Section>
  );
}
