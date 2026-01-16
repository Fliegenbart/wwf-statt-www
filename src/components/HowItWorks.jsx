import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Heart, Users } from 'lucide-react';

const steps = [
  {
    icon: Building2,
    number: '01',
    title: 'Unternehmen registrieren',
    description: 'Unternehmen melden ihre Domain an und richten eine DNS-Weiterleitung von www zu wwf ein.',
  },
  {
    icon: Heart,
    number: '02',
    title: 'Nutzer spenden einmalig',
    description: 'Beim ersten Besuch leisten Nutzer einen kleinen Beitrag. Einmalig, transparent, wirkungsvoll.',
  },
  {
    icon: Users,
    number: '03',
    title: 'Gemeinsam Gutes tun',
    description: 'Die Browser-Erweiterung leitet automatisch weiter. Jeder Besuch unterstützt den WWF.',
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="section-padding bg-white" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-5 tracking-tight">
            So funktioniert's
          </h2>
          <p className="text-lg text-[#6e6e73]">
            Eine einfache Idee mit großer Wirkung.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="text-center"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 bg-[#f8faf8] rounded-2xl flex items-center justify-center">
                <step.icon className="w-7 h-7 text-[#1a7f37]" />
              </div>

              {/* Number */}
              <div className="text-sm font-medium text-[#1a7f37] mb-3">
                {step.number}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[#1d1d1f] mb-3">
                {step.title}
              </h3>
              <p className="text-[#6e6e73] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
