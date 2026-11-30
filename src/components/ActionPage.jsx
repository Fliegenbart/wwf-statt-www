import { Check } from 'lucide-react';
import { Section, Reveal, BrowserBar, Meter } from './ui';
import { campaign, mock } from '../config';

const points = [
  'Konkreter Naturschutzbeitrag',
  'Gemeinsames Spendenziel',
  'Transparenter Spendenstand',
  'Spende direkt beim WWF',
];

export default function ActionPage() {
  return (
    <Section
      id="aktionsseite"
      tone="paper"
      path="aktionsseite"
      title="Eine Adresse. Eine eigene Spendenaktion."
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <h3 className="text-3xl md:text-4xl">
            Die Unternehmensadresse wird zum Einstieg in die WWF-Spendenaktion.
          </h3>
          <ul className="mt-8 space-y-3 text-lg">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-deep flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-paper" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-semibold text-deep text-lg">
            Die reguläre Website bleibt erreichbar.
          </p>
        </Reveal>

        {/* Mock-up der Aktionsseite. Beträge sind Beispiele. */}
        <Reveal delay={0.1}>
          <figure>
            <div className="bg-ink-card text-paper rounded-2xl overflow-hidden border border-ink-line shadow-xl">
              <BrowserBar host={`wwf.${campaign.mockDomain}`} dark />
              <div className="p-6 sm:p-8">
                <p
                  className="font-sans font-bold text-6xl sm:text-7xl leading-[0.8] tracking-tighter"
                  aria-hidden="true"
                >
                  ww<span className="text-signal">f</span>.
                </p>
                <p className="font-heading font-bold text-3xl sm:text-4xl mt-5">
                  Ein Buchstabe für die Erde.
                </p>
                <p className="text-soft mt-3">
                  Wir unterstützen den WWF mit {mock.companyPledge}. Gemeinsam wollen wir
                  noch mehr erreichen.
                </p>
                <div className="flex items-baseline justify-between gap-4 mt-6 mb-3">
                  <p className="font-heading font-bold text-signal text-4xl sm:text-5xl leading-none">
                    {mock.companyRaised}
                  </p>
                  <p className="text-soft text-sm sm:text-base">von {mock.companyGoal}</p>
                </div>
                <Meter
                  percent={mock.companyProgress}
                  label={`Beispiel: ${mock.companyRaised} von ${mock.companyGoal} gespendet`}
                />
                <p className="mt-6 bg-signal text-ink font-bold text-center rounded-lg py-3.5">
                  Jetzt beim WWF spenden
                </p>
                <p className="text-soft text-sm text-center mt-4">Zur Unternehmenswebsite →</p>
              </div>
            </div>
            <figcaption className="mt-4 text-sm text-mute">
              Design-Mock-up · Beispielbeträge · keine reale Partnerschaft.
            </figcaption>
          </figure>
        </Reveal>
      </div>

    </Section>
  );
}
