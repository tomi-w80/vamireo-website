# vamireo-website

Projekthomepage für **VAMIREO** unter <https://www.vamireo.de>: eine statische Website ohne
Cookies, ohne Tracking und ohne Inhalte fremder Server.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `site/` | die Website (HTML/CSS, Bilder) – wird so ausgeliefert, wie sie ist |
| `docker/` | nginx-Konfiguration im Container und Sicherheits-Header |
| `Dockerfile`, `compose.yaml` | Container der Website |
| `deploy/nginx-reverse-proxy.conf` | Beispiel für den vorgelagerten Reverse Proxy mit Let's Encrypt |
| `tools/neutralisieren.py` | erzeugt die Web-Bilder aus `material/screenshots/` und ersetzt den Demo-Organisationsnamen |
| `docs/steckbrief.md` | Inhalte, Stand, Gestaltung und Entscheidungen |
| `material/` | gesichtetes Originalmaterial (Logos, Bildschirmfotos) |

## Lokal ansehen

```bash
docker compose up -d --build
```

Danach ist die Seite unter <http://127.0.0.1:8081> erreichbar (Port über `WEBSITE_PORT` änderbar).

## Betrieb auf dem Server

1. Repository auf dem Server klonen bzw. aktualisieren und den Container bauen und starten:
   ```bash
   git pull && docker compose up -d --build
   ```
   Der Container lauscht nur auf `127.0.0.1:8081`, läuft ohne Root-Rechte und mit
   schreibgeschütztem Dateisystem.
2. Im vorhandenen nginx-Reverse-Proxy einen Server-Block für `www.vamireo.de` anlegen, der auf
   `http://127.0.0.1:8081` weiterleitet; `vamireo.de` leitet auf `www.vamireo.de` um. Vorlage:
   `deploy/nginx-reverse-proxy.conf`. Zertifikat per certbot (Let's Encrypt).
3. HSTS setzt der Reverse Proxy; alle übrigen Sicherheits-Header (u. a. eine strenge
   Content-Security-Policy) setzt der Container selbst.

## Bilder aktualisieren

Neue Bildschirmfotos zuerst sichten (nur Demodaten!), in `material/screenshots/` ablegen und dann:

```bash
python3 tools/neutralisieren.py
```

Das Skript braucht Pillow und die Schrift Inter (`fonts-inter`). Die Liste der Bilder mit
Organisationsnamen in der Kopfzeile steht im Skript.

## Vor der Veröffentlichung

- Impressum und Datenschutzerklärung folgen den Angaben auf www.warnecke.xyz. Bei Änderungen dort
  `site/impressum.html` und `site/datenschutz.html` mitziehen.
- Die Kontaktadresse `kontakt@vamireo.de` (Startseite und Impressum) muss eingerichtet sein.
- Die Datenschutzerklärung nennt 30 Tage Speicherdauer für Server-Logs: Logrotation im Reverse
  Proxy entsprechend einstellen (z. B. logrotate `daily` + `rotate 30`).

## Lizenz

Code der Website: GNU GPL v3 oder später. Texte, Bilder und Logos: © 2026 Thomas Warnecke, alle
Rechte vorbehalten.
