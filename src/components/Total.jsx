import { Section, Reveal, Note, Meter } from './ui';
import { campaign, mock } from '../config';

export default function Total() {
  return (
    <Section
      id="spendenstand"
      tone="ink"
      path="spendenstand"
      title="Viele Adressen. Ein gemeinsames Ziel."
      intro="Beim WWF laufen alle eingegangenen Beiträge und Spenden zusammen."
    >
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 lg:gap-12 items-start">
        {/* Mock-up des Kampagnenstands. Zahlen sind frei erfunden. */}
        <Reveal>
          <div className="bg-ink-card border border-ink-line rounded-2xl p-6 sm:p-8">
            <p className="label text-signal">Kampagnenstand · Beispiel</p>
            <p className="font-heading font-bold text-signal text-6xl sm:text-7xl md:text-8xl leading-none mt-5">
              {mock.campaignRaised}
            </p>
            <p className="text-lg mt-3 mb-6">von {mock.campaignGoal}</p>
            <Meter
              percent={mock.campaignProgress}
              label={`Beispiel: ${mock.campaignRaised} von ${mock.campaignGoal} gesammelt`}
            />
            <p className="text-soft mt-6">{mock.campaignAddresses} aktive Unternehmensadressen</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="text-3xl md:text-4xl">Das gemeinsame Finale</h3>
          <p className="text-soft text-lg mt-4 leading-relaxed">
            Am Abend der Earth Hour verkündet der WWF den aktuellen Spendenstand. Nach
            Abrechnung folgt das geprüfte Gesamtergebnis.
          </p>
          <p className="font-heading font-bold text-signal text-3xl md:text-4xl mt-6">
            {campaign.finale}
          </p>
        </Reveal>
      </div>

      <Note tone="ink">
        Dashboard-Mock-up · fiktiver Zwischenstand · Veröffentlichung und Verlinkung nur
        nach WWF-Freigabe.
      </Note>
    </Section>
  );
}
