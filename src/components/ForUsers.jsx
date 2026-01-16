import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Heart, Check, Download } from 'lucide-react';

const donationOptions = [
  { amount: 3, label: 'Starter' },
  { amount: 5, label: 'Supporter' },
  { amount: 10, label: 'Champion' },
];

export default function ForUsers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedAmount, setSelectedAmount] = useState(5);
  const [customAmount, setCustomAmount] = useState('');

  return (
    <section id="donate" className="section-padding bg-white" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Donation Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-6 tracking-tight">
              Dein Beitrag zählt
            </h2>

            <p className="text-lg text-[#6e6e73] mb-10 leading-relaxed">
              Mit einer einmaligen Spende schaltest du alle WWF-Domains frei
              und unterstützt den Schutz unseres Planeten.
            </p>

            {/* Donation Options */}
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-3 gap-3">
                {donationOptions.map((option) => (
                  <button
                    key={option.amount}
                    onClick={() => {
                      setSelectedAmount(option.amount);
                      setCustomAmount('');
                    }}
                    className={`relative p-5 rounded-2xl border-2 transition-all ${
                      selectedAmount === option.amount && !customAmount
                        ? 'border-[#1a7f37] bg-[#f8faf8]'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl font-semibold text-[#1d1d1f]">{option.amount}€</div>
                    <div className="text-sm text-[#6e6e73]">{option.label}</div>
                    {selectedAmount === option.amount && !customAmount && (
                      <div className="absolute top-3 right-3 w-5 h-5 bg-[#1a7f37] rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="relative">
                <input
                  type="number"
                  placeholder="Eigener Betrag"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-[#1a7f37] focus:outline-none transition-colors text-[#1d1d1f]"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[#6e6e73]">€</span>
              </div>
            </div>

            {/* Donate Button */}
            <button className="w-full btn-primary flex items-center justify-center gap-2 text-lg py-4">
              <Heart className="w-5 h-5" />
              Jetzt {customAmount || selectedAmount}€ spenden
            </button>

            <p className="text-sm text-[#6e6e73] text-center mt-4">
              Sichere Zahlung. Deine Daten sind geschützt.
            </p>
          </motion.div>

          {/* Extension Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-[#f8faf8] rounded-3xl p-8 lg:p-10">
              <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">
                Browser-Erweiterung
              </h3>

              <p className="text-[#6e6e73] mb-8 leading-relaxed">
                Die WWF-Web Erweiterung leitet dich automatisch zur wwf-Version
                teilnehmender Websites weiter.
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {[
                  'Automatische Weiterleitung',
                  'Persönliche Statistiken',
                  'Ein-Klick Aktivierung',
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#1d1d1f]">
                    <div className="w-5 h-5 rounded-full bg-[#1a7f37]/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#1a7f37]" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Download Buttons */}
              <div className="flex gap-3">
                <button className="flex-1 btn-dark flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Chrome
                </button>
                <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Firefox
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
