import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Copy, Check } from 'lucide-react';

const dnsExample = `wwf    CNAME    www.example.de.`;

export default function ForCompanies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(dnsExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="for-companies" className="section-padding bg-[#f8faf8]" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-6 tracking-tight">
              Für Unternehmen
            </h2>

            <p className="text-lg text-[#6e6e73] mb-8 leading-relaxed">
              Zeigen Sie Ihren Kunden, dass Nachhaltigkeit Teil Ihrer Unternehmenskultur ist.
              Mit einer einfachen DNS-Konfiguration werden Sie Teil der WWF-Web Initiative.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Kostenlose Teilnahme',
                'Einfache DNS-Konfiguration',
                'Sichtbares Umweltengagement',
                'Teil einer wachsenden Bewegung',
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-[#1d1d1f]">
                  <div className="w-5 h-5 rounded-full bg-[#1a7f37] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-primary">
              Unternehmen anmelden
            </a>
          </motion.div>

          {/* Right Content - Code Example */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-[#1d1d1f] rounded-2xl overflow-hidden">
              {/* Code Window Header */}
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

              {/* Code Content */}
              <div className="p-6">
                <pre className="font-mono text-sm text-white/90">
                  <code>{dnsExample}</code>
                </pre>
              </div>
            </div>

            <p className="mt-6 text-sm text-[#6e6e73]">
              Fügen Sie diesen CNAME-Eintrag zu Ihrer DNS-Konfiguration hinzu.
              Änderungen werden innerhalb von 24-48 Stunden aktiv.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
