#!/usr/bin/env python3
"""Ersetzt den Demo-Organisationsnamen „Lebenshilfe Musterkreis gGmbH“ in den
Bildschirmfotos durch „Musterwerkstatt gGmbH“ (Steckbrief §8.5) und legt
web-taugliche WebP-Fassungen in site/img/screens/ ab.

Aufruf:  python3 tools/neutralisieren.py   (aus dem Repository-Wurzelverzeichnis)
Benötigt Pillow und die Schrift Inter (fonts-inter).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "material" / "screenshots"
DST = ROOT / "site" / "img" / "screens"
NEU = "Musterwerkstatt gGmbH"
FONT_DIR = Path("/usr/share/fonts/opentype/inter")

# Bilder, deren Kopfzeile den Organisationsnamen zeigt (gesichtet am 28.11.2026, project-Bilder am 02.12.2026,
# Lieferschein/Arbeitsgruppen/Anteile am 03.12.2026, Reiter-Masken am 07.12.2026)
KOPFZEILE = [
    "bestaende", "charge-herkunft", "doku-uebersicht", "einkauf-vorschlaege",
    "erp-uebersicht", "fertigungsauftrag", "klientenakte", "roestmeldung",
    "roestprotokoll", "projekte", "projekt-aufgaben", "meine-aufgaben",
    "lieferschein-entnahmen", "auftrag-lieferstand", "preis-anteile", "arbeitsgruppen",
    "retoure-pruefen", "rechnungen", "rechnung-entwurf", "rechnung-e-rechnung", "formulare",
    "lager-uebersicht", "artikel-reiter", "kunde-reiter",
]
BREITEN = (1600, 800)


def textbox(im, x0, x1, y0, y1, dunkel=True, schwelle=140):
    """Begrenzungsrahmen der Textpixel in einem Bereich."""
    px = im.load()
    xs, ys = [], []
    for y in range(y0, y1):
        for x in range(x0, x1):
            r, g, b = px[x, y]
            hell = (r + g + b) / 3
            if (hell < schwelle) if dunkel else (hell > schwelle):
                xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def kopfzeile(im):
    x0, y0, x1, y1 = textbox(im, 480, 1100, 4, 58, schwelle=230)
    d = ImageDraw.Draw(im)
    d.rectangle((x0 - 10, y0 - 8, x1 + 10, y1 + 8), fill=(255, 255, 255))
    font = ImageFont.truetype(str(FONT_DIR / "Inter-SemiBold.otf"), 21)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    d.text((cx, cy), NEU, font=font, fill=(0, 79, 136), anchor="mm")  # #004F88


def begruessungskarte(im):
    """Zweite Fundstelle in doku-uebersicht.jpg: Name in der blauen Karte."""
    x0, y0, x1, y1 = textbox(im, 350, 720, 306, 345, dunkel=False, schwelle=170)
    x0, y0, x1, y1 = x0 - 3, y0 - 3, x1 + 3, y1 + 3
    px = im.load()
    for x in range(x0, x1 + 1):
        oben, unten = px[x, y0 - 2], px[x, y1 + 2]
        for y in range(y0, y1 + 1):
            t = (y - y0) / max(1, y1 - y0)
            px[x, y] = tuple(round(a + (b - a) * t) for a, b in zip(oben, unten))
    font = ImageFont.truetype(str(FONT_DIR / "Inter-Regular.otf"), 20)
    ImageDraw.Draw(im).text((x0 + 3, (y0 + y1) / 2), NEU, font=font,
                            fill=(235, 242, 250), anchor="lm")


def main():
    for breite in BREITEN:
        (DST / str(breite)).mkdir(parents=True, exist_ok=True)
    for quelle in sorted(SRC.glob("*.jpg")):
        im = Image.open(quelle).convert("RGB")
        if quelle.stem in KOPFZEILE:
            kopfzeile(im)
        if quelle.stem == "doku-uebersicht":
            begruessungskarte(im)
        for breite in BREITEN:
            h = round(im.height * breite / im.width)
            ziel = DST / str(breite) / f"{quelle.stem}.webp"
            im.resize((breite, h), Image.LANCZOS).save(ziel, "WEBP", quality=82, method=6)
        print("ok", quelle.name)


if __name__ == "__main__":
    main()
