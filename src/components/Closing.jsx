import { Reveal } from './ui';
import { campaign } from '../config';

export default function Closing() {
  return (
    <section id="kontakt" className="section-padding bg-signal text-ink">
      <div className="section-container">
        <Reveal>
          <p className="label mb-5 text-ink/80">wwf.{campaign.exampleDomain}/kontakt</p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl max-w-5xl">
            Ein Buchstabe verändert eine Adresse.
            <br className="hidden sm:block" />{' '}
            Viele Adressen verändern, was wir gemeinsam erreichen.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-4xl">
            <div>
              <h3 className="text-3xl">Ihr Unternehmen möchte dabei sein?</h3>
              <p className="mt-3 text-lg">
                Die Anmeldung öffnet, sobald die Aktion mit dem WWF vereinbart ist. Der
                Pilot startet mit bestehenden WWF-Partnern.
              </p>
            </div>
            <div>
              <h3 className="text-3xl">Kontakt</h3>
              <p className="mt-3 text-lg">
                {campaign.contactName} · {campaign.sender}
              </p>
              {campaign.contactEmail && (
                <a
                  href={`mailto:${campaign.contactEmail}`}
                  className="text-lg font-semibold underline underline-offset-4"
                >
                  {campaign.contactEmail}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
