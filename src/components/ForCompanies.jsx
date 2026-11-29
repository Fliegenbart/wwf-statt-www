import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { campaign } from '../config';

const dnsExample = `wwf    CNAME    ${campaign.platformTarget}`;

const conditions = [
  'Fester Beitrag direkt an den WWF',
  'Prüfung und Freigabe durch den WWF',
  'Ein DNS-Eintrag, kein Eingriff in Ihre Website',
  'Befristet auf die Aktionswoche',
];

export default function ForCompanies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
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
    <section id="for-companies" className="section-padding bg-white" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-6 tracking-tight">
              Für Unternehmen
            </h2>

            <p className="text-lg text-[#6e6e73] mb-8 leading-relaxed">
              Die wwf-Adresse bekommt nur, wer dem WWF einen festen Beitrag zusagt
              und vom WWF freigegeben wird. Der WWF entscheidet, wer dabei ist.
            </p>

            <ul className="space-y-4 mb-8">
              {conditions.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#1d1d1f]">
                  <div className="w-5 h-5 rounded-full bg-[#1a7f37] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-sm text-[#6e6e73] mb-10">
              Die Höhe des Beitrags und die Kriterien für die Freigabe legt der WWF fest.
            </p>

            <a href="#kontakt" className="btn-primary">
              Interesse anmelden
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-[#1d1d1f] rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="text-sm text-white/50 font-mono">DNS-Eintrag</span>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Kopiert
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Kopieren
                    </>
                  )}
                </button>
              </div>

              <div className="p-6 overflow-x-auto">
                <pre className="font-mono text-sm text-white/90">
                  <code>{dnsExample}</code>
                </pre>
              </div>
            </div>

            <p className="mt-6 text-sm text-[#6e6e73]">
              Beispiel. Die wwf-Adresse zeigt auf die zentrale Aktionsplattform, dort
              liegen Seite und Zertifikat. Die Zieladresse erhalten Sie mit der Freigabe.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
