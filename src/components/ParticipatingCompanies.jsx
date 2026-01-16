import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const companies = [
  { name: 'TechStart', initial: 'T' },
  { name: 'GreenEnergy', initial: 'G' },
  { name: 'BioMarkt', initial: 'B' },
  { name: 'EcoTech', initial: 'E' },
  { name: 'FairTrade', initial: 'F' },
  { name: 'CleanCode', initial: 'C' },
];

export default function ParticipatingCompanies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding bg-[#f8faf8]" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-5 tracking-tight">
            Bereits dabei
          </h2>
          <p className="text-lg text-[#6e6e73]">
            Diese Unternehmen unterstützen den WWF mit ihrer Domain.
          </p>
        </motion.div>

        {/* Companies Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
        >
          {companies.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 * index }}
              className="bg-white rounded-2xl p-6 text-center border border-gray-100"
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-[#f8faf8] rounded-xl flex items-center justify-center">
                <span className="text-[#1a7f37] font-semibold text-lg">
                  {company.initial}
                </span>
              </div>
              <span className="text-sm font-medium text-[#1d1d1f]">
                {company.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="text-[#6e6e73] mb-6">
            Ihr Unternehmen fehlt noch?
          </p>
          <a
            href="#for-companies"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Jetzt teilnehmen
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
