import { campaign } from '../config';

const pageLinks = [
  { label: 'So funktioniert\'s', href: '#mechanik' },
  { label: 'Aktionsseite', href: '#aktionsseite' },
  { label: 'Verdoppeln', href: '#verdoppeln' },
  { label: 'Technik', href: '#technik' },
  { label: 'Vertrauen', href: '#vertrauen' },
  { label: 'Pilot', href: '#pilot' },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="section-container py-14">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10">
          <div>
            <p className="font-mono font-bold text-lg">
              <span className="text-signal">wwf.</span> statt www.
            </p>
            <p className="text-soft text-sm max-w-sm mt-4">
              Ein Fundraising-Konzept zur Earth Hour {campaign.year}: Unternehmen machen
              ihre Adresse zum Einstieg in eine Spendenaktion für den WWF (World Wide Fund
              For Nature).
            </p>
          </div>

          <nav aria-label="Abschnitte">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-soft hover:text-paper transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="text-soft text-sm mt-12 pt-8 border-t border-ink-line max-w-4xl">
          Konzeptentwurf von {campaign.sender}, Stand {campaign.status}. Diese Seite ist
          keine Seite des WWF; es gibt keine WWF-Freigabe und keine bestätigte Teilnahme.
          Alle Kampagnenmotive, Termine und Spendenbeträge sind Vorschläge oder Beispiele.
        </p>
      </div>
    </footer>
  );
}
