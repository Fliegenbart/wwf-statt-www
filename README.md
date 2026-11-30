# wwf. statt www.

Kampagnenseite zum Konzept „wwf. statt www. – Ein Buchstabe für die Erde“ von e23: Zur Earth Hour stellen Unternehmen ihre Adresse von `www.firma.de` auf `wwf.firma.de` und machen sie zum Einstieg in eine Spendenaktion für den WWF.

**Status: Konzeptentwurf.** Die Aktion ist nicht mit dem WWF vereinbart. Die Seite ist per `noindex` von Suchmaschinen ausgenommen und trägt oben einen Konzept-Hinweis. Beides erst entfernen, wenn der WWF zugestimmt hat.

Inhalt und Gestaltung folgen dem Fundraising-Pitch (Stand November 2026).

## Mechanik

1. **Zusage:** Ein vom WWF freigegebenes Unternehmen sagt einen festen Naturschutzbeitrag zu.
2. **Aktivierung:** Es richtet `wwf.firma.de` ein und teilt die Adresse über seine eigenen Kanäle.
3. **Spenden:** Kund:innen, Mitarbeitende und Partner spenden direkt an den WWF.
4. **Verdoppeln:** Optional legt das Unternehmen zu jeder Privatspende denselben Betrag dazu, bis zum vereinbarten Limit.

Die Website des Unternehmens bleibt unberührt. Zahlung und Spendenquittung laufen beim WWF.

## Mock-ups und Beispielbeträge

Die Seite zeigt drei Mock-ups: die Aktionsseite eines Unternehmens, das Kommunikationspaket und den Kampagnenstand. Alle Beträge darin sind frei erfunden und stehen in `src/config.js` unter `mock`. Auf der Seite sind sie als Beispiel gekennzeichnet. Diese Kennzeichnung nicht entfernen, solange es keine echten Zahlen gibt.

Die Zahlen zur Earth Hour 2026 (405 Unternehmen, 506 Städte und Gemeinden) stammen aus der Pressemitteilung des WWF Deutschland vom 28.03.2026.

## Inhalte ändern

Termine, Beispieladressen, Absender und Kontakt stehen in `src/config.js`.

- `contactEmail` ist leer. Sobald eine Adresse eingetragen ist, zeigt der Kontaktblock einen Mail-Link.
- `platformTarget` ist ein Platzhalter für das Ziel des DNS-Eintrags.

Nicht auf der Seite, weil nur für das Gespräch mit dem WWF gedacht: Rechenbeispiel zu den Einnahmen, Rollen und Honorar, Vorarbeiten, Quellenliste.

## Vor einem Livegang offen

- Zustimmung des WWF, Naturschutzzweck, Beiträge und Matching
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
