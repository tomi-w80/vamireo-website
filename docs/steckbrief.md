# Steckbrief für die Projekthomepage www.vamireo.de

Stand: 10.12.2026 · Grundlage: VAMIREO Version 0.37.5 (README, Handbuch und Versionshistorie
des Produkt-Repositorys VAMIREO, das **privat** ist) sowie VAMIREO.recruiting Version 0.5.1
(README, Changelog und Entwicklungsplan des Repositorys VAMIREO.recruiting)

Dieser Steckbrief ist der Ausgangspunkt für die Website. Er beschreibt nur Funktionen, die es in
VAMIREO tatsächlich gibt. Was geplant ist, steht ausdrücklich unter „Geplant“. Offene
Entscheidungen stehen am Ende; sie werden nicht erfunden, sondern mit dem Projektverantwortlichen
geklärt.

---

## 1. Worum geht es?

**VAMIREO** ist eine ganzheitliche, **selbst gehostete** Software für die **Eingliederungshilfe**
– für Einrichtungen, die Menschen mit Behinderung begleiten, und ihre Werkstätten. Sie verbindet
Betreuungsdokumentation, Verwaltung und Warenwirtschaft in einer Anwendung im Browser.

- Eigenentwicklung, läuft auf dem eigenen Server der Einrichtung (Docker Compose)
- keine Pflicht-Anbindung an Cloud-Dienste, keine Telemetrie
- Oberfläche auf Deutsch, Ziel Barrierefreiheit nach **WCAG 2.2 AA**
- Lizenz: **GNU GPL v3 oder später** · © 2026 Thomas Warnecke

### Was bedeutet VAMIREO?

| Buchstabe | Wert | Bedeutung |
| --- | --- | --- |
| **V** | Verantwortung | für Menschen und ihre individuellen Bedürfnisse |
| **A** | Assistenz | Unterstützung für ein selbstbestimmtes Leben |
| **M** | Miteinander | Zusammenarbeit von Klienten, Fachkräften und Angehörigen |
| **I** | Inklusion | gleichberechtigte Teilhabe am gesellschaftlichen Leben |
| **R** | Ressourcen | Stärken und Fähigkeiten erkennen und fördern |
| **E** | Entwicklung | individuelle Förderung und persönliche Fortschritte |
| **O** | Orientierung | Struktur, Transparenz und Sicherheit im Alltag |

Bild: `material/screenshots/vamireo-bedeutung.jpg` bzw. `material/logos/vamireo-bedeutung.webp`.

---

## 2. Die Module

Die Anwendung besteht aus Bereichen, zwischen denen man über Reiter wechselt. Jede Person sieht nur
die Bereiche, für die sie Rechte hat (wer nur im Lager arbeitet, sieht doku nicht).

### VAMIREO.doku – Betreuung und Dokumentation

- **Übersicht** mit anstehenden Terminen, offenen Entwürfen, zugeordneten Klienten und Geburtstagen
- **Meine Klienten**: Karten mit Fälligkeiten, offenen Entwürfen, Geburtstagen und Favoriten
- **Klientenakte**: Stammdaten, wichtige Hinweise, Kontaktpersonen mit Zeitraum, Dokumente mit
  Dokumentart, „gültig bis“ und Wiedervorlage, Einwilligungen (Profilfoto nur mit Einwilligung)
- **Dokumentation**: Betreuungs-, Gruppen- und Schnelldokumentation, Maßnahmennachweise mit
  Teilnehmerliste; Felder für Ziel, Maßnahme, Ergebnis und Handlungsbedarf; Entwürfe
- **Unterschriften und Quittierungen** direkt im Browser
- **Diktieren** in Dokumentationsfeldern – Spracherkennung (Whisper) **auf dem eigenen Server**
- **Verlaufsbericht** je Klient und Berichte als **PDF** mit Logo der Einrichtung
- **Datei-Anhänge** mit Virenprüfung (ClamAV)
- **Mitteilungen**, optional auch per WhatsApp über die offizielle Business-Plattform
  (standardmäßig ausgeschaltet)
- **Als App installierbar** (PWA); **Schnelldokumentation ohne Verbindung**, verschlüsselt auf dem
  Gerät, automatische Übertragung, sobald wieder Netz da ist

### VAMIREO.erp – Warenwirtschaft und Produktion

Entstanden für eine Werkstatt mit Kaffeerösterei – die Funktionen sind allgemein nutzbar.

- **Artikel** mit Preistabelle, Kunden und Lieferanten, **Lager** mit Lagerplätzen; die Karten
  sind in **Reiter** gegliedert (0.37.2–0.37.4): Kunden/Lieferanten (Warenwirtschaft,
  Rechnungsanschrift, Lieferanschriften, Ansprechpartner), Artikel (Stammdaten, Einheit und
  Verpackung, Einkauf, Preise, Bestand, Bewegungen), Lager (Lagerübersicht, Freilager, Standort,
  Lager anlegen, Lagerplätze)
- **Biolager** (0.37.3): Bio-Artikel nur ins Biolager, ins Biolager nur Bio-Artikel – geprüft
  beim Einlagern, Wareneingang, Korrekturzugang und Umlagerung; Sperr-, Ausschuss- und
  Produktionslager ausgenommen
- **Buchen**: Ein-, Aus- und Umlagern mit unveränderlichem Bewegungsjournal und Storno;
  **Bestände** je Lager, Mindestbestand, Bestandsliste als PDF
- **Etiketten** mit QR-Code; **Kamera-Scan** von QR-Codes auf Smartphone und Tablet
- **Stücklisten** mit Versionen, Freigabe und mehrstufiger Bedarfsrechnung
- **Einkauf**: Lieferantenkonditionen mit Preisstaffeln, **automatische Bestellvorschläge**,
  Bestellung als PDF und per E-Mail, **Wareneingang** mit Teillieferungen und Lieferscheinablage;
  Bestellung als **Geschäftsbrief** mit Briefkopf aus den Firmendaten oder eigenem Formular,
  neue Formular-Belegart „Bestellung“ (0.37.5)
- **Auftragsbearbeitung**: **Angebote** (Preisfindung, Rabatte, Steuerausweis, Textbausteine,
  Geschäftsbrief nach DIN 5008 als PDF) und **Kundenaufträge** mit nachvollziehbaren Fassungen der
  Auftragsbestätigung, Versand per E-Mail
- **Chargenverwaltung**: Chargen ab dem Wareneingang, Quarantäne und Freigabe, Sperren und Rückruf,
  Herkunft und Verwendung jeder Charge
- **Fertigungsaufträge**: Materialreservierung je Charge, Rückmeldung, neue Charge mit
  Verknüpfung zu den verbrauchten Chargen, **Fertigungsvorschläge** aus Mindestbestand und
  Kundenaufträgen, mehrstufig über die Stückliste, Fertigungsauftrag als PDF
- **Lieferscheine und Warenausgang** (0.35.0): aus dem Kundenauftrag (Teillieferungen, Reste mit
  Grund streichen) oder ohne Auftrag; keine Preise; Entnahme je Lagerplatz und Charge mit Vorschlag
  nach FIFO/FEFO; Packzettel, PDF mit Chargennummern, E-Mail mit Versandprotokoll; nach dem Buchen
  unveränderlich, Storno bucht zurück; Lieferstand je Auftragsposition
- **Arbeitsgruppen** mit Kostenstelle (0.36.0): je Artikel, Vorschlag im Fertigungsauftrag
- **Material- und Lohnanteil** an Verkaufspreisen in % und Euro (0.36.0); die Rechnung weist
  daraus den Lohnanteil aus (§ 223 SGB IX)
- **Retouren** (0.36.1): gegen einen gebuchten Lieferschein je Entnahme (Lagerplatz, Charge) mit
  Grund, wahlweise mit Ersatzlieferung; Ware ins Sperrlager, Prüfung mit Freigabe auf einen
  Lagerplatz oder Verschrottung, auch in Teilmengen; Spalte „Zurück“ im Lieferstand
- **Rechnungen** (0.37.0): aus einem oder mehreren Lieferscheinen (Sammelrechnung) oder ohne
  Lieferschein; lückenlose Nummern (RE-/GS-JJJJ-NNNNN), unveränderlich archiviertes PDF mit
  Prüfsumme, Versand per E-Mail; Summe Lohnanteil netto mit Hinweistext (§ 223 SGB IX);
  Gutschriften (auch teilweise und aus einer Retoure) und Stornorechnungen
- **E-Rechnung** (0.37.1): ZUGFeRD (EN 16931) im PDF/A-3 und als XML, gegen das Schema geprüft;
  XRechnung für Kunden mit Leitweg-ID; abweichende Rechnungsanschrift; Prüfung der Pflichtangaben;
  Positionen mit 0 % Umsatzsteuer noch nicht als E-Rechnung möglich
- **Eigene Formulare** (0.37.1): Briefpapier als PDF für alle Verkaufsbelege (Seite 1 und
  Folgeseiten), Fassungen „gültig ab“, Ränder, Probedruck; Zuordnung zu Mitarbeitenden und Gruppen; löschbar, solange sie auf keinem
  Beleg stehen (0.37.4)
- **Rösten mit Einbrand** (0.33.0): Röstmeldung je Röstvorgang mit Röster, Röstzeit,
  Rohkaffee-Einsatz und gewogenem Röstkaffee; Einbrand in kg und % mit Warnung gegen den Richtwert;
  **Röstprotokoll** mit Summen als PDF und CSV

### VAMIREO.project – Projekte und Aufgaben (neu in 0.34.0/0.34.1)

Interne Projekte und Aufgaben **ohne Klientenbezug** (z. B. Sommerfest, Tag der offenen Tür).

- Eigener Reiter „project“, Rollen **Projektmitarbeit** und **Projektadministration** (Vergabe in sys)
- **Projekte** anlegen, bearbeiten, archivieren, reaktivieren; Mitglieder mit den Projektrollen
  Projektleitung, Mitglied, Leseberechtigt
- **Aufgaben** mit Titel, Beschreibung, Status, Priorität, Verantwortlichen und Fälligkeit;
  Schnellerfassung, Suche, Filter, Sortierung, **Historie** aller Änderungen
- **Meine Aufgaben** projektübergreifend; Überfälliges und heute Fälliges hervorgehoben
- Wer entfernt, auf Leserechte gesetzt oder gesperrt wird, gibt seine Aufgaben automatisch frei
- **E-Mail bei Zuweisung** (nicht bei Selbstzuweisung) und **Erinnerung am Vortag** der
  Fälligkeit; beide unter „Mein Profil“ abschaltbar; Versand über einen eigenen Dienst mit
  Wiederholung, Übersicht „Mailversand (Projekte)“ in sys ohne Inhalte

### VAMIREO.sys – zentrale Verwaltung

- Klienten (auch **CSV-Import**), Fachbereiche, Gruppen, Kontaktpersonen und -rollen, Kataloge
- Organisation mit Logo, Impressum und Datenschutzerklärung
- **Rollen & Rechte** per Häkchen – serverseitig geprüft und protokolliert
- **Benutzer**, optional **Anmeldung über das Active Directory** (nur verschlüsselt; Rollen werden
  in VAMIREO vergeben)
- **Software-Info** mit Versionshistorie; Hinweis auf neue Versionen per E-Mail (optional)
- **Handbuch** für Anwender in der Anwendung, auch als PDF

### VAMIREO.recruiting – Bewerbermanagement (eigenständige Anwendung, Version 0.5.1)

Eigene Anwendung im Stil von VAMIREO: eigene Installation (Docker Compose), Datenbank, Anmeldung
und Rechteverwaltung; **technisch nicht mit doku, erp, project oder sys verbunden**. Version 0.5.1,
**nicht produktionsbereit**, nicht für echte Bewerberdaten freigegeben (erst nach Abnahme und Freigabe).

- Stellen anlegen (formatierter Text) und veröffentlichen
- Karriereportal: Stellenangebote mit Suche, Online-Bewerbung mit Unterlagen, Virenprüfung,
  Eingangsbestätigung per E-Mail, Impressum und Datenschutzhinweise
- Manuelle Erfassung von Bewerbungen (Post, E-Mail, persönlich)
- Bewerberakte mit Unterlagen, internen Notizen, freiwilligen Bewertungen (keine Gesamtpunktzahl,
  keine automatische Auswertung), Statusverlauf
- Ablauf: Prüfung, Weiterleitung an Fachbereiche, Einladungs-/Absagevorschlag, Freigabe; Status
  wechselt erst nach Übergabe der E-Mail an den Mailserver
- Vorstellungsgespräche mit Kalenderdatei (Einladung, Verschiebung, Absage), Gespräch dokumentieren,
  Zusage, Einstellung (0.4.0)
- Kommunikationsverlauf, E-Mail-Vorlagen mit Vorschau, Einzelnachrichten
- Übersicht mit Kennzahlen, Liste, Tafel, Kalender, Fristen und Eskalation
- Anmeldung lokal oder per Active Directory, Zwei-Faktor-Anmeldung, Rollen je Organisationseinheit,
  Audit-Protokoll
- Keine automatisierte Bewertung, Auswahl oder Ablehnung; keine externen KI-Dienste

- Bewerberpool mit Einwilligung per Link, Schlagworten, Stellenzuordnung; Ende bei Widerruf/Ablauf (0.5.0)
- Löschkonzept: Löschdatum je Abschlussart, tägliche Löschroutine, Löschsperren, Löschübersicht,
  Löschnachweis ohne Personendaten (0.5.0)
- Betroffenenrechte: Datenauskunft (ZIP), Einschränkung, vorzeitige Löschung (0.5.0)
- Beteiligung und Freigaben je Rolle und Organisationseinheit (0.5.0)
- Auswertungen mit Filtern, Tabellen, CSV/Excel-Export, Kleingruppenschutz (< 5) (0.5.0)
- Audit-Protokoll mit Filter und CSV-Export (0.5.0)
- Karriereportal anpassbar: Überschrift, Einleitung, Leistenfarbe, eigenes Portal-Logo (0.5.1)

Geplant: Phase 6 Qualitätssicherung und Abnahme (Sicherheitsprüfung, Lasttest, Backup/Restore u. a.).
Keine Termine.

Das Karriereportal ist seit 0.5.1 der Website der ersten Einrichtung nachempfunden. Deshalb zeigt
die Website **kein Bild des Portals** (Einrichtung wird nicht genannt, kein fremdes Design).

Bilder: `material/screenshots/recruiting-*.jpg`, am 10.12.2026 (Version 0.5.1) aus einer lokalen Testinstallation
mit erfundenen Demodaten erzeugt (Organisationsname „Musterwerkstatt gGmbH“), gesichtet.
Logo: `material/logos/vamireo-recruiting.webp`, aus dem Originallogo nur zugeschnitten und verkleinert.

---

## 3. Technik und Betrieb (für IT-Verantwortliche)

| Thema | VAMIREO |
| --- | --- |
| Betrieb | eigener Server bzw. eigene VM, Docker Compose, hinter eigenem Reverse Proxy |
| Bausteine | Python/FastAPI, PostgreSQL 16, React/TypeScript, ClamAV, Whisper (Spracherkennung lokal) |
| Daten | bleiben auf dem eigenen Server; keine Telemetrie; externe Dienste nur optional |
| Zugriff | Browser auf PC, Tablet und Smartphone; als App installierbar (PWA) |
| Anmeldung | lokale Konten oder Active Directory (LDAPS) |
| Sicherheit | Rechte serverseitig je Rolle und je Objekt geprüft, Prüfprotokoll, keine Inhalte in Logs |
| Lizenz | GNU GPL v3 oder später |

---

## 4. Stand und Reifegrad – bitte ehrlich darstellen

- Aktuelle Version: **0.37.5** (Versionen 0.x = in Entwicklung)
- **Pilotbetrieb** auf eigenem Server ist möglich – **mit synthetischen Testdaten**.
- **Vor dem Einsatz mit echten Klientendaten (Version 1.0.0) noch offen:** getestetes
  Backup/Restore, Zwei-Faktor-Anmeldung für Administratoren, Datenschutz-Folgenabschätzung,
  technisch-organisatorische Maßnahmen, Sicherheitstest; Unterschrift durch Vertretung.
- Die Anmeldung über das Active Directory ist gegen ein echtes Verzeichnis noch nicht erprobt.

Die Website darf VAMIREO daher **nicht** als „fertig für den Produktivbetrieb mit Klientendaten“
bewerben.

### Geplant (ERP)

| Version | Inhalt |
| --- | --- |
| 0.38.0 | Mischen und Abfüllen (Mischverhältnis, Abfüllung, Chargenetiketten, MHD) |
| 0.39.0 | Lohnfertigung mit Beistellteilen |
| 0.40.0 | Rückverfolgung über alle Stufen, Rückrufbericht, Auswertungen |
| 1.0.0 | Freigabe für echte Klientendaten (siehe oben) |

Lieferschein und Rechnung wurden vor Mischen und Abfüllen gezogen (03.12.2026).

Reihenfolge und Inhalte können sich ändern; Termine nicht nennen.

---

## 5. Marke und Gestaltung

- **Logos** (WebP) in `material/logos/`: `vamireo.webp` (Gesamtmarke), `vamireo-doku.webp`,
  `vamireo-erp.webp`, `vamireo-sys.webp`, `vamireo-bedeutung.webp`
- **Farben der Anwendung**
  - Interaktion/Primär: `#0069B4`, kräftig: `#004F88` (Überschriften, Links)
  - Hintergrund: `#F3F6FA`, Flächen: `#FFFFFF`, Text: `#1A1F26`, gedämpft: `#4A5562`
  - Modulfarben der Seitenleiste: doku `#0D3D30` (Akzent `#3FD6A8`), erp `#0A4047`
    (Akzent `#5EE6E0`), sys `#0C2C52` (Akzent `#66B2FF`)
- **Schrift**: Systemschrift (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) –
  keine Webfonts von fremden Servern
- **Tonalität**: klar, freundlich, auf Augenhöhe; Fachbegriffe der Eingliederungshilfe ja,
  IT-Jargon nur im Technik-Teil

---

## 6. Bildmaterial

Alle Bildschirmfotos zeigen **ausschließlich Demodaten** (erfundene Personen wie „Monika Meyer“,
„Anna Beispiel“, Kundennummer 0815, Ort „Musterstadt“, Organisation „Lebenshilfe Musterkreis gGmbH“).
Sie wurden vor der Übernahme gesichtet. Format 1600 × 1000 px (JPEG), außer
`vamireo-bedeutung.jpg` (1400 × 933).

| Datei | Zeigt | Vorschlag für Alternativtext |
| --- | --- | --- |
| `vamireo-bedeutung.jpg` | Logo und Bedeutung der Buchstaben | Die sieben Werte hinter dem Namen VAMIREO |
| `anmeldung.jpg` | Anmeldeseite | Anmeldeseite von VAMIREO |
| `doku-uebersicht.jpg` | Startseite doku | Übersicht mit Terminen, Entwürfen und Schnellzugriff |
| `meine-klienten.jpg` | Meine Klienten | Kartenansicht der zugeordneten Klienten mit Fälligkeiten |
| `klientenakte.jpg` | Klientenakte | Klientenakte mit wichtigem Hinweis und Stammdaten |
| `dokumentation-neu.jpg` | neue Dokumentation mit Diktieren | Dokumentation mit Ziel, Maßnahme und Diktierfunktion |
| `erp-uebersicht.jpg` | Startseite erp | Übersicht der Warenwirtschaft mit Schnellzugriff |
| `bestaende.jpg` | Bestände | Bestandsliste mit Mindestbestand und Lagern |
| `stueckliste-bedarf.jpg` | Stückliste | Stückliste mit Bedarfsberechnung über alle Stufen |
| `einkauf-vorschlaege.jpg` | Bestellvorschläge | Automatische Bestellvorschläge mit Klärungshinweis |
| `angebot-bearbeiten.jpg` | Angebot | Angebot mit Positionen, Rabatten und Steuersätzen |
| `auftrag-bearbeiten.jpg` | Kundenauftrag | Kundenauftrag mit Bestandsanzeige und Lieferterminen |
| `charge-herkunft.jpg` | Charge | Charge mit Herkunft aus der Rohkaffee-Charge |
| `fertigungsauftrag.jpg` | Fertigungsauftrag | Fertigungsauftrag mit reserviertem Material |
| `roestmeldung.jpg` | Röstmeldung | Röstmeldung mit Röster, Röstzeit und Gewichten |
| `roestprotokoll.jpg` | Röstprotokoll | Röstprotokoll mit Einbrand und Abweichungen |

Weitere Bilder (insgesamt 32) liegen im Produkt-Repository unter
`apps/backend/app/handbook/bilder/`. Neue Bilder vor der Veröffentlichung ebenfalls sichten.

---

## 7. Vorschlag für den Aufbau der Website

1. **Start**: Claim, kurzer Nutzen, drei Modul-Kacheln, ein großes Bildschirmfoto
2. **Module**: doku, erp, sys mit Funktionen und Bildern
3. **Werte**: die Bedeutung von VAMIREO
4. **Technik & Datenschutz**: selbst gehostet, keine Telemetrie, Rechtekonzept, Open Source
5. **Stand & Fahrplan**: ehrlicher Reifegrad, geplante Versionen
6. **Kontakt**
7. **Impressum** und **Datenschutzerklärung** (Pflicht)

Technisch reicht eine **statische Website** (HTML/CSS, ggf. ein Generator), ohne Cookies, ohne
Tracking, ohne eingebundene Inhalte fremder Server (Schriften, Karten, Videos, CDNs).

---

## 8. Offene Entscheidungen (vor oder während des Baus klären)

1. **Hosting**: eigener Server hinter dem vorhandenen Reverse Proxy, oder Webhoster? Wie wird
   veröffentlicht (z. B. automatisch aus diesem Repository)?
2. **Zielgruppe**: Einrichtungen/Träger als mögliche Nutzer, IT-Verantwortliche, Entwickler – oder
   alle? Davon hängen Tonalität und Gewichtung ab.
3. **Quellcode**: Das Produkt-Repository ist derzeit **privat**. Soll die Website auf den Quellcode
   verweisen (GPL), oder erst später? Bis dahin keinen Link auf den Quellcode setzen.
4. **Erste Einrichtung nennen?** Das README nennt den ersten Einsatzort. Ob und wie die Einrichtung
   öffentlich genannt wird, muss sie selbst freigeben.
5. **„Lebenshilfe“ in den Bildern**: Die Demodaten heißen „Lebenshilfe Musterkreis gGmbH“.
   „Lebenshilfe“ ist der Name eines bestehenden Verbands. Für eine öffentliche Website ggf. neue
   Bildschirmfotos mit neutralem Namen (z. B. „Musterwerkstatt gGmbH“) erzeugen.
6. **Kontakt**: welche Adresse (z. B. Helpdesk-Adresse aus dem README oder eine neue
   `@vamireo.de`-Adresse), Kontaktformular ja/nein (Formular braucht Datenschutzhinweise und
   Verarbeitung auf dem eigenen Server)?
7. **Impressum und Datenschutzerklärung**: Wer ist Anbieter der Website (Privatperson oder
   Organisation)? Inhalte rechtlich prüfen lassen.
8. **Demo**: Soll es eine öffentliche Demo mit Demodaten geben, oder nur Bilder?
9. **Lizenz der Website**: Code der Website und Texte/Bilder (z. B. GPL für Code, Bilder
   © Thomas Warnecke)?
10. **Sprache**: nur Deutsch, oder später auch Englisch?

### Entscheidungen vom 28.11.2026 (für den ersten Entwurf)

| Nr. | Entscheidung |
| --- | --- |
| 1 | **Hosting**: eigener Docker-Container (nginx, statisch) hinter dem vorhandenen nginx-Reverse-Proxy mit Let's Encrypt. Veröffentlichung vorerst per `git pull && docker compose up -d --build` auf dem Server; Automatisierung offen. |
| 2 | **Zielgruppe**: Einrichtungen/Träger zuerst; IT-Verantwortliche im Abschnitt „Technik & Datenschutz“; Entwickler nur kurz (Open Source). |
| 3 | **Quellcode**: noch kein Link. Die Website nennt die GPL und sagt, dass der Quellcode derzeit nicht öffentlich ist. |
| 4 | **Erste Einrichtung**: wird nicht genannt; neutral „eine Werkstatt mit Kaffeerösterei“. |
| 5 | **„Lebenshilfe“ in den Bildern**: der Name wird in den Web-Bildern grafisch durch „Musterwerkstatt gGmbH“ ersetzt (`tools/neutralisieren.py`). Neue Bildschirmfotos mit neutralem Namen bleiben wünschenswert. |
| 6 | **Kontakt**: nur E-Mail, kein Formular. Adresse `kontakt@vamireo.de` (bestätigt, auch im Impressum). |
| 7 | **Anbieter**: Thomas Warnecke als Privatperson. Impressum und Datenschutzerklärung übernehmen die Angaben und Texte von www.warnecke.xyz (Stand 28.11.2026), ergänzt um Lizenz- und TLS-Hinweise. E-Mail im Impressum: `kontakt@vamireo.de`. Server-Logs werden 30 Tage gespeichert. Aufsichtsbehörde wird (wie auf www.warnecke.xyz) nicht namentlich genannt; ggf. rechtlich prüfen lassen. |
| 8 | **Demo**: keine öffentliche Demo, nur Bilder; Vorführung auf Anfrage per E-Mail. |
| 9 | **Lizenz der Website**: Code GPL-3.0-or-later; Texte, Bilder, Logos © Thomas Warnecke, alle Rechte vorbehalten. |
| 10 | **Sprache**: vorerst nur Deutsch. |

### Entscheidungen vom 10.12.2026 (VAMIREO.recruiting)

| Nr. | Entscheidung |
| --- | --- |
| 11 | **VAMIREO.recruiting auf die Website**: ja. Die Arbeit ist von Thomas Warnecke; Darstellung unter GPL-3.0-or-later, © Thomas Warnecke. |
| 12 | **Einrichtung**: wird auch bei recruiting nicht genannt; die Bilder zeigen „Musterwerkstatt gGmbH“. |
| 13 | **Quellcode**: kein Link auf das Repository VAMIREO.recruiting. |
| 14 | **Bildschirmfotos**: selbst erzeugt aus einer lokalen Testinstallation mit erfundenen Demodaten. |
| 15 | **Logo**: Originallogo nur beschnitten (weißer Rand) und verkleinert, sonst unverändert. |
| 16 | **Darstellung**: eigenständige Anwendung, technisch getrennt, optisch im gleichen Stil wie VAMIREO. |
