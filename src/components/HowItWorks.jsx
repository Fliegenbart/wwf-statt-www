import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Handshake, ShieldCheck, Globe, Share2 } from 'lucide-react';

const steps = [
  {
    icon: Handshake,
    number: '01',
    title: 'Zusagen',
    description: 'Ihr Unternehmen sagt dem WWF einen festen Beitrag zu.',
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: 'Freigeben',
    description: 'Der WWF prüft Ihr Unternehmen und gibt die Adresse frei.',
  },
  {
    icon: Globe,
    number: '03',
    title: 'Eintragen',
    description: 'Ihre IT setzt einen DNS-Eintrag: wwf.ihrefirma.de zeigt auf die Aktionsseite.',
  },
  {
    icon: Share2,
    number: '04',
    title: 'Teilen',
    description: 'Sie verlinken Ihre wwf-Adresse in Posts, Newslettern und Signaturen.',
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="section-padding bg-white" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-5 tracking-tight">
            So funktioniert's
          </h2>
          <p className="text-lg text-[#6e6e73]">
            Vier Schritte, davon nur einer technisch.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-[#f8faf8] rounded-2xl flex items-center justify-center">
                <step.icon className="w-7 h-7 text-[#1a7f37]" />
              </div>
              <div className="text-sm font-medium text-[#1a7f37] mb-3">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-[#1d1d1f] mb-3">
                {step.title}
              </h3>
              <p className="text-[#6e6e73] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-16 text-center text-[#1d1d1f] font-medium bg-[#f8faf8] rounded-2xl px-6 py-5 max-w-3xl mx-auto"
        >
          Ihre eigene Website bleibt unberührt. Keine App, keine Erweiterung, nichts zu installieren.
        </motion.p>
      </div>
    </section>
  );
}
