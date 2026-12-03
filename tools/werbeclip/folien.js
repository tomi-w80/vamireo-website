const { chromium } = require('playwright');
const fs = require('fs');
// Rendert die Folien des Werbeclips als PNG (1920 × 1080) nach tools/werbeclip/frames/.
// Aufruf aus dem Repository-Wurzelverzeichnis:  node tools/werbeclip/folien.js
// Danach:  python3 tools/werbeclip/video.py
// Bilder und Logos kommen aus site/img/ (vorher ggf. tools/neutralisieren.py ausführen).
// Texte nur aus docs/steckbrief.md – nichts behaupten, was VAMIREO nicht kann.
const path = require('path');
const D = __dirname;
const SITE = path.resolve(D, '../../site') + '/';
const VERSION = '0.36.0';
const css = `
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;font-family:Inter,system-ui,sans-serif;color:#1a1f26;
 background:radial-gradient(1400px 800px at 85% -10%, rgba(0,105,180,.16), transparent 70%),#f3f6fa}
.dunkel{background:linear-gradient(140deg,#0069b4,#004f88);color:#fff}
.mitte{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;text-align:center;padding:0 160px}
h1{font-size:92px;line-height:1.1;color:#004f88;letter-spacing:-.01em}
.dunkel h1{color:#fff}
p.sub{font-size:44px;color:#4a5562;margin-top:36px;line-height:1.35}
.dunkel p.sub{color:rgba(255,255,255,.9)}
.logo{width:820px;background:#fff;border-radius:28px;padding:30px 50px;box-sizing:content-box;box-shadow:0 10px 40px rgba(16,32,56,.12)}
.bild{display:grid;grid-template-columns:600px 1fr;gap:70px;align-items:center;height:100%;padding:0 110px}
.bild h2{font-size:64px;line-height:1.12;color:#004f88}
.bild h2 span{color:var(--a)}
.bild p{font-size:36px;line-height:1.4;color:#4a5562;margin-top:28px}
.modul{display:inline-block;font-size:28px;font-weight:700;color:#fff;background:var(--m);padding:8px 22px;border-radius:10px;margin-bottom:28px}
.screen{border-radius:22px;overflow:hidden;box-shadow:0 10px 50px rgba(16,32,56,.22);border:1px solid #d5dde7;background:#fff}
.screen img{display:block;width:100%}
.demo{position:absolute;right:40px;bottom:28px;font-size:22px;color:#4a5562}
.werte{display:grid;grid-template-columns:repeat(7,1fr);gap:22px;margin-top:60px;width:100%}
.w{background:#fff;border-radius:20px;padding:30px 12px;box-shadow:0 6px 24px rgba(16,32,56,.1)}
.w b{display:grid;place-items:center;width:110px;height:110px;margin:0 auto 18px;border-radius:18px;font-size:64px;color:#fff;background:linear-gradient(160deg,#1a8ad6,#004f88)}
.w span{font-size:27px;font-weight:700;color:#004f88}
.punkte{display:grid;grid-template-columns:repeat(3,1fr);gap:36px;margin-top:70px;width:100%}
.pk{background:#fff;border-radius:22px;padding:44px 30px;box-shadow:0 6px 24px rgba(16,32,56,.1);text-align:left}
.pk h3{font-size:44px;color:#004f88}
.pk p{font-size:30px;color:#4a5562;margin-top:14px;line-height:1.35}
.badge{display:inline-block;font-size:34px;font-weight:700;color:#5c3a00;background:#fff6e0;border:2px solid #f0d28c;border-radius:999px;padding:12px 34px;margin-bottom:40px}
.mail{display:inline-block;margin-top:50px;font-size:52px;font-weight:700;background:#fff;color:#004f88;padding:22px 50px;border-radius:18px}
`;
const doku = '--m:#0d3d30;--a:#0b8a66', erp = '--m:#0a4047;--a:#0a8a85', project = '--m:#0b3550;--a:#0a8f80', sys = '--m:#0c2c52;--a:#0069b4';
const bild = (st, modul, titel, text, img) => `<div class="bild" style="${st}">
 <div>${modul ? `<span class="modul">${modul}</span>` : ''}<h2>${titel}</h2><p>${text}</p></div>
 <div class="screen"><img src="img/screens/1600/${img}.webp"></div></div><div class="demo">Demodaten</div>`;
const szenen = [
 ['', `<div class="mitte"><img class="logo" src="img/logos/vamireo.webp"><p class="sub">Software für die Eingliederungshilfe</p></div>`],
 ['', `<div class="mitte"><h1 style="font-size:84px;white-space:nowrap">Begleitung, Verwaltung und Werkstatt<br>in einer Anwendung</h1><p class="sub">Für Einrichtungen, die Menschen mit Behinderung begleiten,<br>und ihre Werkstätten.</p></div>`],
 ['', bild(doku,'VAMIREO.doku','Betreuung und <span>Dokumentation</span>','Termine, offene Entwürfe und Geburtstage auf der Startseite.','doku-uebersicht')],
 ['', bild(doku,'VAMIREO.doku','Meine Klienten','Fälligkeiten, Entwürfe und Favoriten im Blick – bis zur vollständigen Klientenakte.','meine-klienten')],
 ['', bild(doku,'VAMIREO.doku','Einfach <span>diktieren</span>','Die Spracherkennung läuft auf dem eigenen Server. Schnelldokumentation auch ohne Verbindung.','dokumentation-neu')],
 ['', bild(erp,'VAMIREO.erp','Warenwirtschaft und <span>Produktion</span>','Lager, Einkauf, Angebote, Kundenaufträge und Lieferscheine mit Chargen.','erp-uebersicht')],
 ['', bild(erp,'VAMIREO.erp','Chargen <span>lückenlos</span> nachvollziehen','Herkunft und Verwendung jeder Charge, Quarantäne, Sperren und Rückruf.','charge-herkunft')],
 ['', bild(erp,'VAMIREO.erp','Rösten mit <span>Einbrand</span>','Röstmeldung je Röstvorgang mit Einbrand in kg und %, Röstprotokoll als PDF und CSV.','roestprotokoll')],
 ['', bild(project,'VAMIREO.project','Projekte und <span>Aufgaben</span>','Wer macht was bis wann? Mit E&#8209;Mail bei Zuweisung und Erinnerung vor der Frist. Ohne Klientenbezug.','projekt-aufgaben')],
 ['', `<div class="mitte"><img class="logo" style="width:760px" src="img/logos/vamireo-sys.webp"><h1 style="font-size:72px;margin-top:50px">Rollen &amp; Rechte per Häkchen</h1><p class="sub">Serverseitig geprüft und protokolliert. Jede Person sieht nur,<br>wofür sie Rechte hat.</p></div>`],
 ['', `<div class="mitte"><h1 style="font-size:76px">Was bedeutet VAMIREO?</h1><div class="werte">${[['V','Verantwortung'],['A','Assistenz'],['M','Miteinander'],['I','Inklusion'],['R','Ressourcen'],['E','Entwicklung'],['O','Orientierung']].map(([b,w])=>`<div class="w"><b>${b}</b><span>${w}</span></div>`).join('')}</div></div>`],
 ['', `<div class="mitte"><h1 style="font-size:76px">Ihre Daten bleiben im Haus</h1><div class="punkte">
   <div class="pk"><h3>Selbst gehostet</h3><p>Läuft auf dem eigenen Server der Einrichtung.</p></div>
   <div class="pk"><h3>Keine Telemetrie</h3><p>Externe Dienste nur, wenn Sie sie einschalten.</p></div>
   <div class="pk"><h3>Open Source</h3><p>GNU GPL v3 oder später.</p></div></div></div>`],
 ['', `<div class="mitte"><span class="badge">In Entwicklung · Version ${VERSION}</span><h1 style="font-size:70px">Pilotbetrieb mit Testdaten möglich</h1><p class="sub">Für echte Klientendaten ist VAMIREO noch nicht freigegeben.<br>Die Freigabe ist für Version 1.0 geplant.</p></div>`],
 ['dunkel', `<div class="mitte"><img class="logo" style="width:700px" src="img/logos/vamireo.webp"><h1 style="font-size:80px;margin-top:60px">www.vamireo.de</h1><span class="mail">kontakt@vamireo.de</span></div>`],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (let i = 0; i < szenen.length; i++) {
    const [cls, html] = szenen[i];
    fs.mkdirSync(`${D}/frames`, { recursive: true });
    fs.writeFileSync(`${D}/frames/folie.html`, `<!doctype html><html lang="de"><meta charset="utf-8"><base href="file://${SITE}"><style>${css}</style><body class="${cls}">${html}</body></html>`);
    await p.goto('file://' + D + '/frames/folie.html'); await p.waitForTimeout(150);
    await p.screenshot({ path: `${D}/frames/s${String(i).padStart(2,'0')}.png` });
  }
  await b.close(); console.log(szenen.length, 'Szenen');
})();
