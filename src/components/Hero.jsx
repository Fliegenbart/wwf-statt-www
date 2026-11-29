import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { campaign } from '../config';

export default function Hero() {
  const [urlText, setUrlText] = useState('www');

  useEffect(() => {
    const interval = setInterval(() => {
      setUrlText(prev => prev === 'www' ? 'wwf' : 'www');
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#f8faf8]">
      <div className="section-container relative z-10 text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Adresszeile: ein Buchstabe wechselt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-flex items-center gap-3 bg-white rounded-2xl px-5 sm:px-6 py-4 mb-12 shadow-sm border border-gray-100"
          >
            <div className="hidden sm:flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center font-mono text-gray-600 text-sm sm:text-base">
              <span className="text-gray-400">https://</span>
              <motion.span
                key={urlText}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`font-semibold ${urlText === 'wwf' ? 'text-[#1a7f37]' : 'text-gray-800'}`}
              >
                {urlText}
              </motion.span>
              <span className="text-gray-400">.{campaign.exampleDomain}</span>
            </div>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-semibold text-[#1d1d1f] mb-6 leading-[1.1] tracking-tight">
            Eine Woche lang
            <br />
            wird aus www <span className="text-[#1a7f37]">wwf.</span>
          </h1>

          <p className="text-xl md:text-2xl text-[#6e6e73] mb-4 max-w-2xl mx-auto font-normal leading-relaxed">
            Zur Earth Hour {campaign.year} zeigen Unternehmen schon in der Adresszeile,
            dass sie den WWF unterstützen.
          </p>

          <p className="font-mono text-sm sm:text-base text-[#1a7f37] mb-12">
            Aktionswoche {campaign.week}
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#for-companies" className="btn-primary text-lg">
              Als Unternehmen mitmachen
            </a>
            <a href="#how-it-works" className="btn-secondary text-lg">
              So funktioniert's
            </a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#how-it-works"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Nach unten"
        >
          <ArrowDown className="w-6 h-6" />
        </motion.a>
      </div>
    </section>
  );
}
