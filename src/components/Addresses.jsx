import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

// Bewusst leer: Hier stehen nur Adressen, die der WWF freigegeben hat.
const approvedAddresses = [];
const openSlots = 6;

export default function Addresses() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const slots = Math.max(openSlots - approvedAddresses.length, 0);

  return (
    <section id="adressen" className="section-padding bg-[#f8faf8]" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-5 tracking-tight">
            Die ersten Adressen
          </h2>
          <p className="text-lg text-[#6e6e73]">
            Die Aktion startet mit Unternehmen, die bereits mit dem WWF zusammenarbeiten.
            Die Liste erscheint hier, sobald der WWF die ersten Adressen freigegeben hat.
          </p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16 max-w-4xl mx-auto"
        >
          {approvedAddresses.map((domain) => (
            <li
              key={domain}
              className="bg-white rounded-2xl px-6 py-5 border border-gray-100 font-mono text-[#1d1d1f]"
            >
              <span className="text-[#1a7f37] font-semibold">wwf</span>.{domain}
            </li>
          ))}
          {Array.from({ length: slots }, (_, index) => (
            <li
              key={`slot-${index}`}
              className="rounded-2xl px-6 py-5 border border-dashed border-gray-300 font-mono text-gray-400 flex items-center gap-1"
            >
              <span className="text-[#1a7f37] font-semibold">wwf</span>.
              <span className="sr-only">Platz noch frei</span>
              <span aria-hidden="true" className="h-2 flex-1 rounded-full bg-gray-200" />
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="text-[#6e6e73] mb-6">
            Ihre Adresse soll hier stehen?
          </p>
          <a
            href="#for-companies"
            className="btn-secondary inline-flex items-center gap-2"
          >
            So machen Sie mit
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
