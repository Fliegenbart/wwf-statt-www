import { useState } from 'react';
import { ArrowRight, Copy, Check } from 'lucide-react';
import { Section, Reveal, Note } from './ui';
import { campaign } from '../config';

const dnsExample = `wwf    CNAME    ${campaign.platformTarget}`;

const stages = [
  {
    label: 'Unternehmen',
    title: 'wwf.firma.de',
    description: 'DNS-Eintrag, Domain- und IT-Freigabe',
  },
  {
    label: 'Aktionsplattform',
    title: 'Gemeinsame Vorlage',
    description: 'HTTPS, Hostname-Prüfung, Kampagnendaten',
  },
  {
    label: 'WWF',
    title: 'Offizielle Spendenaktion',
    description: 'Zahlung und Spendenquittung beim WWF',
  },
];

export default function Tech() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(dnsExample);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Zwischenablage nicht verfügbar: Eintrag lässt sich weiter von Hand markieren.
    }
  };

  return (
    <Section
      id="technik"
      tone="paper"
      path="technik"
      title="Einfach für Unternehmen. Sicher im Betrieb."
      intro="Eine zentrale Vorlage für freigegebene Domains; die bestehende Website wird nicht ersetzt."
    >
      <ol className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3 md:gap-4">
        {stages.map((stage, index) => (
          <li key={stage.label} className="contents">
            <Reveal
              delay={0.08 * index}
              className="bg-paper-card border border-paper-line rounded-2xl p-6"
            >
              <p className="label text-deep">{stage.label}</p>
              <h3 className="text-3xl mt-4">{stage.title}</h3>
              <p className="text-mute mt-3">{stage.description}</p>
            </Reveal>
            {index < stages.length - 1 && (
              <ArrowRight
                className="hidden md:block self-center w-5 h-5 text-deep"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>

      <Reveal delay={0.1}>
        <p className="mt-6 bg-mint rounded-xl px-6 py-4 font-semibold">
          TLS-Zertifikate, Cookie-Risiken, Datenschutz und DNS-Rückbau werden vor dem Start
          geprüft.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 max-w-2xl">
          <p className="mb-3 font-semibold">Der eine Eintrag, den Ihre IT setzt:</p>
          <div className="bg-ink text-paper rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-ink-line">
              <span className="label text-soft">DNS-Eintrag · Beispiel</span>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-sm text-soft hover:text-paper transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Kopiert
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Kopieren
                  </>
                )}
              </button>
            </div>
            <div className="p-5 overflow-x-auto">
              <pre className="font-mono text-sm">
                <code>{dnsExample}</code>
              </pre>
            </div>
          </div>
          <p className="mt-3 text-sm text-mute">
            Die Zieladresse erhalten Sie mit der Freigabe durch den WWF.
          </p>
        </div>
      </Reveal>

      <Note tone="paper">
        Bei restriktiver IT alternativ: statische Aktionsseite auf der Infrastruktur des
        Unternehmens.
      </Note>
    </Section>
  );
}
