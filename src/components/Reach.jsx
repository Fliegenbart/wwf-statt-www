import { Section, Reveal, Note, BrowserBar } from './ui';
import { campaign } from '../config';

export default function Reach() {
  return (
    <Section
      id="reichweite"
      tone="paper"
      path="reichweite"
      title="Die Unternehmen bringen ihre Reichweite mit."
      intro="Nicht nur eine neue Subdomain, sondern ein fertiges Kommunikationspaket für die Aktionswoche."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-5">
        {/* Website-Banner */}
        <Reveal className="md:col-span-2 lg:col-span-1">
          <figure className="h-full bg-paper-card border border-paper-line rounded-2xl overflow-hidden flex flex-col">
            <BrowserBar host={`www.${campaign.mockDomain}`} />
            <div className="p-5 flex-1 flex flex-col" aria-hidden="true">
              <div className="bg-deep text-paper rounded-lg px-5 py-4">
                <p className="font-heading font-bold text-2xl">Diese Woche: wwf statt www.</p>
                <p className="text-sm mt-1">Jetzt gemeinsam für die Erde spenden →</p>
              </div>
              <div className="grid grid-cols-[1.2fr_1fr] gap-5 mt-5 flex-1">
                <div className="space-y-3 pt-1">
                  <div className="h-3 w-3/4 rounded bg-paper-line" />
                  <div className="h-2 w-full rounded bg-paper-line/70" />
                  <div className="h-2 w-5/6 rounded bg-paper-line/70" />
                  <div className="h-2 w-2/3 rounded bg-paper-line/70" />
                </div>
                <div className="min-h-24 rounded-lg bg-mint" />
              </div>
            </div>
            <figcaption className="label text-deep px-5 pb-5">Website-Banner</figcaption>
          </figure>
        </Reveal>

        {/* Social Post */}
        <Reveal delay={0.08}>
          <figure className="h-full bg-ink text-paper rounded-2xl p-6 flex flex-col">
            <figcaption className="label text-signal">Social Post</figcaption>
            <div className="mt-8 flex-1" aria-hidden="true">
              <p className="font-sans font-bold text-6xl leading-[0.8] tracking-tighter">
                ww<span className="text-signal">f</span>.
              </p>
              <p className="font-heading font-bold text-3xl mt-6">
                Ein Buchstabe
                <br />
                für die Erde.
              </p>
            </div>
            <p className="font-mono text-sm mt-8" aria-hidden="true">
              <span className="text-signal">wwf</span>.firma.de
            </p>
          </figure>
        </Reveal>

        {/* E-Mail-Signatur */}
        <Reveal delay={0.16}>
          <figure className="h-full bg-paper-card border border-paper-line rounded-2xl p-6 flex flex-col">
            <figcaption className="label text-deep">E-Mail-Signatur</figcaption>
            <div className="mt-8 flex-1" aria-hidden="true">
              <p className="font-semibold">Max Mustermann</p>
              <p className="text-mute text-sm mt-1">Beispielfirma GmbH</p>
              <hr className="border-paper-line my-5" />
              <p className="font-heading font-bold text-2xl">Wir machen mit.</p>
              <p className="font-mono text-sm mt-2">
                <span className="text-deep">wwf</span>.firma.de
              </p>
            </div>
            <p className="text-mute text-sm mt-8" aria-hidden="true">Zur Earth Hour spenden</p>
          </figure>
        </Reveal>
      </div>

      <Note tone="paper">
        Illustrative Motive · zusätzliche Module für Newsletter, Intranet und QR-Codes.
      </Note>
    </Section>
  );
}
