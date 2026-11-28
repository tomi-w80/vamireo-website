# vamireo-website

Projekthomepage für **VAMIREO** unter <https://www.vamireo.de>: eine statische Website ohne
Cookies, ohne Tracking und ohne Inhalte fremder Server.

- [Aufbau des Repositorys](#aufbau-des-repositorys)
- [Lokal ansehen](#lokal-ansehen)
- [Anleitung: Veröffentlichen auf dem Server](#anleitung-veröffentlichen-auf-dem-server)
- [Website aktualisieren](#website-aktualisieren)
- [Bilder aktualisieren](#bilder-aktualisieren)
- [Fehlersuche](#fehlersuche)

## Aufbau des Repositorys

| Pfad | Inhalt |
| --- | --- |
| `site/` | die Website (HTML/CSS, Bilder), wird unverändert ausgeliefert |
| `Dockerfile`, `compose.yaml` | Container der Website (nginx, ohne Root-Rechte, schreibgeschützt) |
| `docker/` | nginx-Konfiguration **im** Container, Sicherheits-Header |
| `deploy/nginx/` | Vorlagen für den nginx-Reverse-Proxy **auf dem Server** |
| `deploy/logrotate/` | Logrotation: Protokolle 30 Tage aufbewahren |
| `tools/neutralisieren.py` | erzeugt die Web-Bilder aus `material/screenshots/` |
| `docs/steckbrief.md` | Inhalte, Stand, Gestaltung und Entscheidungen |
| `material/` | gesichtetes Originalmaterial (Logos, Bildschirmfotos) |

So hängt alles zusammen:

```
Browser ──HTTPS──▶ nginx-Reverse-Proxy (Server, Port 443, Let's Encrypt)
                        │  HTTP
                        ▼
                   Container „vamireo-website“ (127.0.0.1:8081 → nginx im Container, Port 8080)
```

## Lokal ansehen

```bash
docker compose up -d --build
```

Die Seite ist dann unter <http://127.0.0.1:8081> erreichbar.

## Anleitung: Veröffentlichen auf dem Server

Die Anleitung geht von einem Debian- oder Ubuntu-Server aus. Dort laufen bereits Docker (mit dem
Compose-Plugin) und nginx als Reverse Proxy direkt auf dem Host. Alle Befehle werden als root bzw.
mit `sudo` ausgeführt.

### Voraussetzungen prüfen

1. **DNS**: `vamireo.de` und `www.vamireo.de` zeigen per A- (und ggf. AAAA-)Eintrag auf den Server.
   ```bash
   dig +short vamireo.de www.vamireo.de
   ```
2. **Firewall**: Die Ports 80 und 443 sind von außen erreichbar.
3. **Port 8081** ist auf dem Server frei. Ist er belegt, in Schritt 1 einen anderen Port wählen,
   z. B. `WEBSITE_PORT=8090` in eine Datei `.env` neben `compose.yaml` schreiben, und in
   `vamireo-https.conf` denselben Port eintragen.
4. **certbot** ist installiert:
   ```bash
   apt install certbot
   ```

### Schritt 1: Website-Container starten

```bash
cd /opt
git clone https://github.com/tomi-w80/vamireo-website.git
cd vamireo-website
docker compose up -d --build
```

Das Repository ist öffentlich, der Server braucht zum Klonen also keine Zugangsdaten.

Prüfen, ob die Seite lokal antwortet. Die Antwort muss `ok` sein:

```bash
curl http://127.0.0.1:8081/healthz
```

Der Container startet nach einem Neustart des Servers automatisch (`restart: unless-stopped`).

### Schritt 2: HTTP-Teil im Reverse Proxy einrichten

Der HTTP-Teil beantwortet die Prüfung von Let's Encrypt und leitet alles andere auf HTTPS um.

```bash
mkdir -p /var/www/letsencrypt /var/log/nginx/vamireo
cp deploy/nginx/vamireo-http.conf /etc/nginx/sites-available/
ln -s /etc/nginx/sites-available/vamireo-http.conf /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

### Schritt 3: Zertifikat bei Let's Encrypt holen

```bash
certbot certonly --webroot -w /var/www/letsencrypt \
  -d www.vamireo.de -d vamireo.de \
  --deploy-hook "systemctl reload nginx"
```

Das Zertifikat liegt danach unter `/etc/letsencrypt/live/www.vamireo.de/`. Den Pfad gibt certbot
am Ende aus. Weicht er ab, in `vamireo-https.conf` anpassen.

certbot erneuert das Zertifikat automatisch über den systemd-Timer `certbot.timer`. Der
Deploy-Hook lädt nginx danach neu. Testen:

```bash
certbot renew --dry-run
```

### Schritt 4: HTTPS-Teil einrichten

```bash
cp deploy/nginx/vamireo-https.conf /etc/nginx/sites-available/
ln -s /etc/nginx/sites-available/vamireo-https.conf /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

Der HTTPS-Teil leitet `https://vamireo.de` auf `https://www.vamireo.de` um und reicht die Anfragen
an den Container weiter. Er setzt HSTS und schreibt ein eigenes Zugriffsprotokoll mit **gekürzter
IP-Adresse** nach `/var/log/nginx/vamireo/`.

> Hat der Server kein IPv6, die Zeilen `listen [::]:…` in beiden Dateien entfernen, sonst meldet
> `nginx -t` einen Fehler.

### Schritt 5: Logs nach 30 Tagen löschen

Die Datenschutzerklärung sagt zu, dass Zugriffsprotokolle 30 Tage gespeichert und danach gelöscht
werden.

```bash
cp deploy/logrotate/vamireo-website /etc/logrotate.d/
logrotate -d /etc/logrotate.d/vamireo-website
```

`logrotate -d` macht nur einen Probelauf und darf keine Fehler melden.

**Wichtig:** Die Website darf **nicht** zusätzlich ins allgemeine `/var/log/nginx/access.log`
protokollieren. Das ist erfüllt, weil beide HTTPS-Server-Blöcke eine eigene `access_log`-Zeile
haben. Für den HTTP-Teil (Schritt 2) gilt das allgemeine Protokoll. Dort stehen nur Umleitungen
und Zertifikatsprüfungen, die die Standard-Rotation von Debian (`/etc/logrotate.d/nginx`) nach 14
Tagen löscht.

### Schritt 6: Prüfen

```bash
curl -I http://vamireo.de           # 301 → https://www.vamireo.de/
curl -I https://vamireo.de          # 301 → https://www.vamireo.de/
curl -I https://www.vamireo.de      # 200, mit strict-transport-security und content-security-policy
tail -n 3 /var/log/nginx/vamireo/access.log   # IP-Adressen enden auf .0
```

Danach im Browser <https://www.vamireo.de> öffnen und die Links zu Impressum und Datenschutz
anklicken.

## Website aktualisieren

Nach Änderungen im Repository auf dem Server:

```bash
cd /opt/vamireo-website
git pull
docker compose up -d --build
```

Der Reverse Proxy muss dafür nicht angefasst werden. Alte Images gelegentlich aufräumen:

```bash
docker image prune -f
```

## Bilder aktualisieren

Neue Bildschirmfotos zuerst sichten (nur Demodaten!), in `material/screenshots/` ablegen und dann:

```bash
python3 tools/neutralisieren.py
```

Das Skript braucht Pillow und die Schrift Inter (`fonts-inter`). Es ersetzt den Demo-Namen
„Lebenshilfe Musterkreis gGmbH“ durch „Musterwerkstatt gGmbH“. Die Liste der betroffenen Bilder
steht im Skript.

## Fehlersuche

| Problem | Prüfen |
| --- | --- |
| `502 Bad Gateway` | Läuft der Container? `docker compose ps`, `docker compose logs`, `curl http://127.0.0.1:8081/healthz` |
| `nginx -t` meldet `cannot load certificate` | Schritt 3 ausgelassen oder anderer Zertifikatspfad, siehe Ausgabe von `certbot certificates` |
| certbot: `Timeout during connect` / `unauthorized` | DNS-Einträge, Port 80 in der Firewall, Schritt 2 aktiv? |
| `nginx -t` meldet `Address family not supported` | Server ohne IPv6: Zeilen `listen [::]:…` entfernen |
| Port 8081 belegt | `WEBSITE_PORT` in `.env` setzen und in `vamireo-https.conf` anpassen |
| Reverse Proxy läuft auf einem anderen Rechner | siehe „Reverse Proxy auf einem anderen Rechner“ unten |

### Reverse Proxy auf einem anderen Rechner

Standardmäßig ist der Container nur unter `127.0.0.1` erreichbar, also nur vom Server selbst.
Läuft nginx auf einer anderen Maschine, in `.env` die **eigene LAN-Adresse** des Docker-Servers
eintragen (nicht `0.0.0.0`, damit der Port nicht auf allen Schnittstellen offen ist):

```bash
cat > .env <<'ENV'
WEBSITE_PORT=8082
WEBSITE_BIND=192.168.1.20
ENV
docker compose up -d
```

Im Reverse Proxy dann `proxy_pass http://192.168.1.20:8082;` eintragen.

Der Port ist damit für alle Rechner im Subnetz offen. Docker umgeht dabei Regeln von `ufw`.
Soll nur der Proxy zugreifen dürfen, eine Regel in der Kette `DOCKER-USER` setzen
(Proxy-Adresse hier `192.168.1.10`):

```bash
iptables -I DOCKER-USER -p tcp -m conntrack --ctorigdstport 8082 ! -s 192.168.1.10 -j DROP
```

Die Regel überlebt keinen Neustart: mit `iptables-persistent` o. Ä. sichern.

### Reverse Proxy in einem Docker-Container

Läuft der Reverse Proxy selbst in einem Docker-Container, erreicht er `127.0.0.1:8081` des Hosts
nicht. Dann den Website-Container ins Docker-Netz des Proxys hängen und `proxy_pass` auf
`http://vamireo-website:8080` setzen.

## Rechtstexte

Impressum und Datenschutzerklärung folgen den Angaben auf www.warnecke.xyz. Ändern sie sich dort,
`site/impressum.html` und `site/datenschutz.html` mitziehen. Kontaktadresse ist überall
`kontakt@vamireo.de`.

## Lizenz

Code der Website: GNU GPL v3 oder später. Texte, Bilder und Logos: © 2026 Thomas Warnecke, alle
Rechte vorbehalten.
