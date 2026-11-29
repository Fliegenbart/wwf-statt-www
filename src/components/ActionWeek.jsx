import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { campaign } from '../config';

const points = [
  {
    title: 'Der digitale Beitrag zur Earth Hour',
    description: 'Die wwf-Adresse ist ein zweites Zeichen neben dem ausgeschalteten Licht.',
  },
  {
    title: 'Werktage für Reichweite',
    description: 'Fünf Arbeitstage für Posts und Newsletter, das Finale am Samstagabend.',
  },
  {
    title: 'Befristet und wiederholbar',
    description: 'Nach der Woche endet die Aktion. Im nächsten Jahr kann sie mit mehr Adressen wiederkommen.',
  },
];

export default function ActionWeek() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="aktionswoche" className="section-padding bg-[#f8faf8]" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-8 tracking-tight">
              Die Woche vor der Earth Hour
            </h2>
            <div className="text-5xl md:text-6xl font-semibold text-[#1a7f37] tracking-tight leading-none mb-4">
              {campaign.week}
            </div>
            <p className="text-lg text-[#6e6e73]">
              Earth Hour: {campaign.earthHour}
            </p>
            <p className="text-sm text-[#6e6e73] mt-6">
              Der Termin ist ein Vorschlag und wird mit dem WWF festgelegt.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            {points.map((point) => (
              <li key={point.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-[#1d1d1f] mb-1">
                  {point.title}
                </h3>
                <p className="text-[#6e6e73] leading-relaxed">
                  {point.description}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
