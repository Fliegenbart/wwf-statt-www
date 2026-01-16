import { Heart } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'So funktioniert\'s', href: '#how-it-works' },
    { label: 'Für Unternehmen', href: '#for-companies' },
    { label: 'Browser-Erweiterung', href: '#donate' },
  ],
  legal: [
    { label: 'Impressum', href: '#' },
    { label: 'Datenschutz', href: '#' },
    { label: 'AGB', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#f8faf8] border-t border-gray-200">
      <div className="section-container py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-[#1a7f37] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">WWF</span>
              </div>
              <span className="font-semibold text-[#1d1d1f] text-lg">
                WWF-Web
              </span>
            </div>
            <p className="text-[#6e6e73] text-sm max-w-xs">
              Das Internet hilft dem Planeten. Eine Initiative zur Unterstützung
              des World Wildlife Fund.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-4">Produkt</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#6e6e73] hover:text-[#1d1d1f] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-4">Rechtliches</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#6e6e73] hover:text-[#1d1d1f] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <p className="text-[#6e6e73] text-sm text-center">
            © 2024 WWF-Web. Made with{' '}
            <Heart className="w-4 h-4 inline text-[#1a7f37]" /> for the planet.
          </p>
        </div>
      </div>
    </footer>
  );
}
