import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { campaign } from '../config';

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

  const navLinks = [
    { href: '#how-it-works', label: 'So funktioniert\'s' },
    { href: '#aktionswoche', label: 'Aktionswoche' },
    { href: '#for-companies', label: 'Für Unternehmen' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Konzept-Hinweis: bleibt sichtbar, solange der WWF nicht zugestimmt hat */}
      <div className="bg-[#1d1d1f] text-white/90 text-xs sm:text-sm text-center px-4 py-2 leading-snug">
        Konzeptentwurf von {campaign.sender}. Keine Seite des WWF, die Aktion ist noch nicht vereinbart.
      </div>

      <div
        className={`transition-all duration-200 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-14">
            {/* Wortmarke */}
            <a href="#" className="font-mono font-semibold text-[#1d1d1f] text-base sm:text-lg">
              <span className="text-[#1a7f37]">wwf.</span> statt www.
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#1d1d1f] text-sm font-medium hover:text-[#1a7f37] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="#for-companies" className="btn-primary text-sm py-2 px-5">
                Mitmachen
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 -mr-2 text-[#1d1d1f] hover:text-[#1a7f37] transition-colors"
              aria-label="Menü öffnen oder schließen"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white border-t border-gray-100"
            >
              <div className="section-container py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[#1d1d1f] font-medium py-3 hover:text-[#1a7f37] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#for-companies"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-primary text-center mt-2"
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
