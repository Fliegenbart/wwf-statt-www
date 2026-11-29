# Aktionsseite (Prototyp)

Die Seite, die Besucher unter `wwf.firma.de` sehen: ein einzelnes `index.html` ohne Build-Schritt.

Sie liest die aufgerufene Adresse aus und zeigt sie im Text an. Der zweite Button führt zur `www`-Adresse derselben Domain. Dieselbe Datei funktioniert deshalb für jede Domain, die auf sie zeigt.

Stand: Entwurf für das Gespräch mit dem WWF. Kein offizielles Angebot des WWF. Texte in eckigen Klammern sind Platzhalter, und der Button „Zum Projekt beim WWF“ hat noch kein Ziel.

## Veröffentlichung

Die Seite läuft als eigenes Vercel-Projekt `wwf-aktionsseite`. Das Projekt ist nicht mit diesem Repo verbunden, die Dateien wurden direkt hochgeladen. Wer hier etwas ändert, muss es dort neu veröffentlichen oder das Projekt mit diesem Ordner als Root Directory verbinden.

`robots.txt` und das `noindex`-Meta-Tag sperren Suchmaschinen.

## Weitere Domain anschließen

1. Beim DNS-Anbieter der Domain einen Eintrag anlegen: Typ `CNAME`, Name `wwf`, Ziel `cname.vercel-dns.com`.
2. Im Vercel-Projekt `wwf-aktionsseite` die Domain `wwf.<domain>` hinzufügen. Vercel stellt das Zertifikat aus.

## Verhältnis zum Rest des Repos

Die React-App im Hauptordner ist die Kampagnen-Landingpage vom Januar 2026 (Variante mit Browser-Erweiterung). Das aktuelle Konzept ist die Aktionswoche zur Earth Hour ohne Erweiterung, für die diese Aktionsseite gedacht ist.
