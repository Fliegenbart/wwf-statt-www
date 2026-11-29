# wwf. statt www.

Kampagnenseite zum Konzept „wwf. statt www.“ von e23: Eine Woche lang stellen Unternehmen ihre Adresse von `www.firma.de` auf `wwf.firma.de` und unterstützen damit den WWF.

**Status: Konzeptentwurf.** Die Aktion ist nicht mit dem WWF vereinbart. Die Seite ist per `noindex` von Suchmaschinen ausgenommen und trägt oben einen Konzept-Hinweis. Beides erst entfernen, wenn der WWF zugestimmt hat.

## Mechanik

1. **Zusagen:** Das Unternehmen sagt dem WWF einen festen Beitrag zu.
2. **Freigeben:** Der WWF prüft das Unternehmen und gibt die Adresse frei.
3. **Eintragen:** Die IT setzt einen DNS-Eintrag, `wwf.firma.de` zeigt auf die zentrale Aktionsplattform.
4. **Teilen:** Das Unternehmen verlinkt die wwf-Adresse in Posts, Newslettern und Signaturen.

Es gibt keine Browser-Erweiterung und keine Spende durch Nutzer. Die Website des Unternehmens bleibt unberührt.

## Inhalte ändern

Termine, Beispieladresse, Absender und Kontakt stehen in `src/config.js`.

- `contactEmail` ist leer. Sobald eine Adresse eingetragen ist, zeigt der Fuß der Seite einen Mail-Link.
- `platformTarget` ist ein Platzhalter für das Ziel des DNS-Eintrags.
- Freigegebene Adressen kommen in `approvedAddresses` in `src/components/Addresses.jsx`. Die Liste ist bewusst leer.

## Vor einem Livegang offen

- Zustimmung des WWF, Beitragshöhe und Freigabekriterien
- Termin der Aktionswoche (Vorschlag: 15.–20. März 2027)
- Impressum und Datenschutzerklärung
- Kontaktadresse und Anmeldeweg

## Entwicklung

```bash
npm install
npm run dev      # lokal starten
npm run build    # nach dist/ bauen
npm run lint
```

React 19, Vite, Tailwind CSS 4, Framer Motion.
