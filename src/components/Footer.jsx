import { campaign } from '../config';

const pageLinks = [
  { label: 'So funktioniert\'s', href: '#how-it-works' },
  { label: 'Aktionswoche', href: '#aktionswoche' },
  { label: 'Für Unternehmen', href: '#for-companies' },
];

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-white border-t border-gray-200">
      <div className="section-container py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="font-mono font-semibold text-[#1d1d1f] text-lg mb-4">
              <span className="text-[#1a7f37]">wwf.</span> statt www.
            </div>
            <p className="text-[#6e6e73] text-sm max-w-xs">
              Eine Woche lang zeigen Unternehmen in ihrer Adresszeile, dass sie den
              WWF (World Wide Fund For Nature) unterstützen.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-4">Seite</h4>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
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

          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-4">Kontakt</h4>
            <p className="text-[#6e6e73] text-sm">
              {campaign.sender}, {campaign.senderCity}
            </p>
            {campaign.contactEmail ? (
              <a
                href={`mailto:${campaign.contactEmail}`}
                className="text-[#1a7f37] text-sm font-medium hover:underline"
              >
                {campaign.contactEmail}
              </a>
            ) : (
              <p className="text-[#6e6e73] text-sm">
                Die Anmeldung öffnet, sobald die Aktion mit dem WWF vereinbart ist.
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <p className="text-[#6e6e73] text-sm text-center max-w-3xl mx-auto">
            Konzeptentwurf von {campaign.sender}, Stand {campaign.status}. Diese Seite ist
            keine Seite des WWF, die Aktion ist noch nicht vereinbart. Termine und
            Bedingungen sind Vorschläge.
          </p>
        </div>
      </div>
    </footer>
  );
}
