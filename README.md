# vamireo-website

Projekthomepage für **VAMIREO** unter <https://www.vamireo.de>: eine statische Website ohne
Cookies, ohne Tracking und ohne Inhalte fremder Server.

## Aufbau

```
Internet ──HTTPS──▶ nginx-Reverse-Proxy (Let's Encrypt)
                         │ HTTP
                         ▼
                    Docker-Server, Port 8082 ──▶ Container „vamireo-website“
```

| Pfad | Inhalt |
| --- | --- |
| `site/` | die Website (HTML/CSS, Bilder) |
| `Dockerfile`, `compose.yaml`, `docker/` | Container der Website |
| `deploy/nginx/` | Vorlagen für den nginx-Reverse-Proxy |
| `deploy/logrotate/` | Logrotation für den Reverse Proxy (30 Tage) |
| `tools/neutralisieren.py` | erzeugt die Web-Bilder aus `material/screenshots/` |
| `tools/werbeclip/` | erzeugt den Werbeclip `site/video/vamireo-werbeclip.mp4` |
| `docs/steckbrief.md` | Inhalte, Stand und Entscheidungen |
| `material/` | Originalmaterial (Logos, Bildschirmfotos) |

## Teil 1: Website im Docker starten

Auf dem Docker-Server:

```bash
git clone https://github.com/tomi-w80/vamireo-website.git
cd vamireo-website
docker compose up -d --build
```

Fertig. Die Website ist jetzt im LAN unter `http://<IP-des-Docker-Servers>:8082` erreichbar,
z. B. im Browser oder vom Proxy aus:

```bash
curl http://<IP-des-Docker-Servers>:8082/healthz     # Antwort: ok
```

Der Container startet nach einem Neustart automatisch.

Ist Port 8082 belegt, einen anderen in eine Datei `.env` neben `compose.yaml` schreiben, z. B.
`WEBSITE_PORT=8090`, und `docker compose up -d` ausführen.

### Website automatisch aktualisieren

Ein Cronjob prüft alle 15 Minuten, ob es auf GitHub (Branch `main`) eine neue Version gibt, und
baut den Container nur dann neu. Einmalig einrichten:

```bash
cp deploy/cron/vamireo-website /etc/cron.d/
```

Liegt das Repository nicht unter `/root/docker/vamireo-website`, den Pfad in
`/etc/cron.d/vamireo-website` anpassen. Was passiert ist, steht in
`/var/log/vamireo-website-update.log` (nur bei neuen Versionen oder Fehlern).

Sofort aktualisieren, ohne auf den Cronjob zu warten:

```bash
./tools/update.sh
```

**Wichtig:** Alles, was auf `main` landet, ist nach spätestens 15 Minuten öffentlich. Änderungen
deshalb auf einem eigenen Branch vorbereiten und erst nach `main` übernehmen, wenn sie fertig sind.
Auf dem Server selbst keine Dateien im Repository ändern (außer `.env`), sonst bricht das Update
mit einem Fehler im Log ab.

## Teil 2: nginx-Reverse-Proxy davor

Auf dem Rechner mit nginx (Debian/Ubuntu). Voraussetzungen: `vamireo.de` und `www.vamireo.de`
zeigen per DNS auf den Proxy (bzw. auf den Router, der Port 80 und 443 dorthin weiterleitet), und
certbot ist installiert (`apt install certbot`).

Die Vorlagen liegen im Repository unter `deploy/`. Entweder das Repository auch auf dem Proxy
klonen oder die drei Dateien hinüberkopieren.

**1. HTTP-Teil** (für die Zertifikatsprüfung und die Umleitung auf HTTPS):

```bash
mkdir -p /var/www/letsencrypt /var/log/nginx/vamireo
cp deploy/nginx/vamireo-http.conf /etc/nginx/sites-available/
ln -s /etc/nginx/sites-available/vamireo-http.conf /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

**2. Zertifikat holen:**

```bash
certbot certonly --webroot -w /var/www/letsencrypt \
  -d www.vamireo.de -d vamireo.de \
  --deploy-hook "systemctl reload nginx"
```

**3. HTTPS-Teil.** In der Datei die Zeile `proxy_pass` auf den Docker-Server setzen
(`DOCKER-SERVER` durch dessen IP-Adresse ersetzen):

```bash
cp deploy/nginx/vamireo-https.conf /etc/nginx/sites-available/
nano /etc/nginx/sites-available/vamireo-https.conf     # proxy_pass http://DOCKER-SERVER:8082;
ln -s /etc/nginx/sites-available/vamireo-https.conf /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

**4. Logs nach 30 Tagen löschen** (so steht es in der Datenschutzerklärung):

```bash
cp deploy/logrotate/vamireo-website /etc/logrotate.d/
```

**5. Prüfen:** <https://www.vamireo.de> im Browser öffnen. `http://` und `https://vamireo.de`
müssen auf `https://www.vamireo.de` umleiten.

Hinweise:
- Hat der Proxy kein IPv6, in beiden Dateien die Zeilen `listen [::]:…` entfernen.
- Das Zugriffsprotokoll des Proxys (`/var/log/nginx/vamireo/`) speichert IP-Adressen nur gekürzt.

## Neue VAMIREO-Version auf der Website nachtragen

Die Website ist statisch: Eine neue Version im Produkt-Repository ändert sie **nicht**
automatisch. Bei jeder neuen Version:

1. Versionshistorie (`apps/backend/app/changelog.py`) und Plan (`docs/naechste-schritte.md`) im
   Produkt-Repository lesen.
2. `docs/steckbrief.md` nachziehen (Stand, Module, Fahrplan).
3. In `site/index.html` Versionsnummer (Hinweis oben, „Stand & Fahrplan“), Funktionslisten und
   Fahrplan anpassen.
4. Neue Bilder aus dem Handbuch sichten, nach `material/screenshots/` kopieren, ggf. in
   `tools/neutralisieren.py` eintragen und das Skript ausführen.
5. Werbeclip neu erzeugen (siehe unten), wenn sich Version oder Funktionen geändert haben.
6. Nach `main` übernehmen – spätestens 15 Minuten später ist es live.

## Werbeclip

Der Clip auf der Startseite (`site/video/`) entsteht aus HTML-Folien – Texte nur aus dem
Steckbrief, Bilder aus `site/img/`. Neu erzeugen (braucht Node mit Playwright und ffmpeg):

```bash
node tools/werbeclip/folien.js
python3 tools/werbeclip/video.py
```

Texte, Reihenfolge und Versionsnummer stehen in `tools/werbeclip/folien.js`, die Dauer je Folie
in `tools/werbeclip/video.py`.

## Bilder aktualisieren

Neue Bildschirmfotos zuerst sichten (nur Demodaten!), in `material/screenshots/` ablegen und dann
`python3 tools/neutralisieren.py` ausführen (braucht Pillow und die Schrift Inter). Das Skript
ersetzt den Demo-Namen „Lebenshilfe Musterkreis gGmbH“ durch „Musterwerkstatt gGmbH“.

## Rechtstexte

Impressum und Datenschutzerklärung folgen den Angaben auf www.warnecke.xyz. Kontaktadresse ist
überall `kontakt@vamireo.de`.

## Lizenz

Code der Website: GNU GPL v3 oder später. Texte, Bilder und Logos: © 2026 Thomas Warnecke, alle
Rechte vorbehalten.
