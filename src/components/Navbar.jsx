import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { campaign } from '../config';

const navLinks = [
  { href: '#mechanik', label: 'So funktioniert\'s' },
  { href: '#verdoppeln', label: 'Verdoppeln' },
  { href: '#technik', label: 'Technik' },
  { href: '#pilot', label: 'Pilot' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Konzept-Hinweis: bleibt sichtbar, solange der WWF nicht zugestimmt hat */}
      <div className="bg-signal text-ink text-xs sm:text-sm font-semibold text-center px-4 py-2 leading-snug">
        Konzeptentwurf von {campaign.sender}. Keine Seite des WWF, die Aktion ist noch nicht vereinbart.
      </div>

      <div
        className={`text-paper transition-colors duration-200 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-ink/90 backdrop-blur-xl border-b border-ink-line'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-14">
            <a href="#" className="font-mono font-bold text-base sm:text-lg">
              <span className="text-signal">wwf.</span> statt www.
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium hover:text-signal transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="#kontakt" className="btn-primary text-sm py-2 px-4">
                Mitmachen
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 -mr-2 hover:text-signal transition-colors"
              aria-label="Menü öffnen oder schließen"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-ink-line overflow-hidden"
            >
              <div className="section-container py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-medium py-3 hover:text-signal transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#kontakt"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-primary mt-2"
                >
                  Mitmachen
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
