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
    <section className="relative min-h-screen flex items-center bg-ink text-paper">
      <div className="section-container w-full pt-36 pb-24 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Adresszeile: ein Buchstabe wechselt */}
          <div className="inline-flex items-center gap-3 bg-ink-card border border-ink-line rounded-xl px-4 sm:px-5 py-3 mb-10">
            <span className="hidden sm:flex gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-soft/50" />
              <span className="w-2 h-2 rounded-full bg-soft/50" />
              <span className="w-2 h-2 rounded-full bg-soft/50" />
            </span>
            <span className="font-mono text-sm sm:text-base text-soft">
              https://
              <motion.span
                key={urlText}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`inline-block font-bold ${urlText === 'wwf' ? 'text-signal' : 'text-paper'}`}
              >
                {urlText}
              </motion.span>
              .{campaign.exampleDomain}
            </span>
          </div>

          <p className="label text-signal mb-6">Earth Hour {campaign.year} · Fundraising</p>

          <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-16">
            <p
              className="font-sans font-bold leading-[0.8] tracking-tighter text-[clamp(7rem,27vw,17rem)]"
              aria-hidden="true"
            >
              ww<span className="text-signal">f</span>.
            </p>
            <div className="lg:pb-6">
              <p className="font-heading font-bold text-signal text-4xl sm:text-5xl leading-none">
                {campaign.weekShort}
              </p>
              <p className="label text-soft mt-3">Aktionswoche · Vorschlag</p>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl mt-10">
            Ein Buchstabe für die Erde.
          </h1>

          <p className="text-lg md:text-2xl text-soft mt-6 max-w-3xl leading-relaxed">
            Zur Earth Hour schalten Städte ihre Wahrzeichen dunkel. Unternehmen verwandeln
            ihre digitale Adresse in eine Spendensammelstelle.{' '}
            <span className="text-paper font-semibold">Aus www. wird wwf.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a href="#kontakt" className="btn-primary text-lg">
              Als Unternehmen mitmachen
            </a>
            <a href="#mechanik" className="btn-secondary text-lg">
              So funktioniert's
            </a>
          </div>
        </motion.div>

        <a
          href="#potenzial"
          className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 text-soft hover:text-paper transition-colors"
          aria-label="Nach unten"
        >
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
}
