# Malerei Peter Wörndle – Landingpage

Moderne, seriöse Landingpage für den bayrischen Malerbetrieb mit Fokus auf Vertrauen und Lead-Generierung.

## Design-System (src/styles.css)

Farbtokens als OKLCH definieren:
- `--primary`: #0B4F9E (kräftiges Blau)
- `--secondary` / `--muted`: #BFBFBF / helles Grau
- `--background`: #FFFFFF
- `--foreground`: #1A1A1A (Anthrazit)
- Dezente Radius (`--radius: 0.75rem`) und weiche Schatten

Typografie via `<link>` im `__root.tsx` head:
- Playfair Display (Serif) für Headings → `--font-serif`
- Inter (Sans) für Body → `--font-sans`

## Struktur

```
src/routes/
  __root.tsx          (Meta-Tags aktualisieren: Titel/Description auf Malerei Wörndle, Fonts einbinden)
  index.tsx           (Komplette Landingpage)
  leistungen.tsx      (Platzhalter-Seite mit Struktur)
  ueber-uns.tsx       (Platzhalter-Seite)
  kontakt.tsx         (Platzhalter-Seite)
  impressum.tsx       (Platzhalter)
  datenschutz.tsx     (Platzhalter)

src/components/landing/
  Header.tsx
  Hero.tsx
  Leistungen.tsx
  UeberUns.tsx
  Kontakt.tsx
  Footer.tsx

src/assets/
  hero-maler.jpg              (Maler streicht Innenraum, Tageslicht)
  fassade.jpg                 (Handwerker an Hausfassade mit Gerüst)
  detail-pinsel.jpg           (Nahaufnahme Pinsel/Rolle)
  werkzeug.jpg                (Malerwerkzeug arrangiert)
```

Alle Bilder via `imagegen` (fast tier, realistisch, warm-professionell) in `src/assets/`.

## Sections (auf `/`)

1. **Header** – Sticky, weißer Hintergrund mit dezentem Border. Textlogo „MALEREI WÖRNDLE" in Playfair. Nav (Leistungen, Über uns, Kontakt als Anchor-Links auf der Landing, `<Link>` für spätere Seiten). Rechts: Telefon `tel:08084432` + Primärbutton „Angebot anfragen" (scrollt zu #kontakt).

2. **Hero** – Zwei-Spalten-Layout (Text links, Bild rechts, gestapelt auf Mobile). H1 in Serif „Ihr Malerbetrieb in Taufkirchen". Untertitel, zwei CTAs, Google-Sterne (4,8 mit SVG-Sternen). Bild mit weichem Schatten und Rundung.

3. **Leistungen** – Grid (3×2 desktop, 1 col mobile). 6 Karten: Innenanstriche, Tapezierarbeiten, Fassadenanstriche, Lackierarbeiten, Renovierung, Beratung vor Ort. Lucide-Icons (Paintbrush, Roller, Home, Sparkles, Hammer, MessageCircle) in Blau-Kreis, Titel Serif, Beschreibung Sans.

4. **Über uns** – Zwei-Spalten: links Bild (Werkzeug/Handwerk), rechts Text + 4 Trust-Punkte mit Icons (CheckCircle, Sparkles, Euro, Users). Darunter Zitat-Card mit Google-Bewertung von Stefan Brandl.

5. **Kontakt** – Zwei-Spalten: links Formular (Name, Telefon, E-Mail, Nachricht) mit React `useState`, Validierung, Submit zeigt Erfolgsmeldung via shadcn `toast` und resettet. Rechts Kontakt-Karte: Adresse, klickbare Telefonnummer, Öffnungszeiten (Di–Fr 9–17, Mo/Sa/So geschlossen), Karten-Platzhalter (grauer Block mit Pin-Icon).

6. **Footer** – Dunkler Anthrazit-Hintergrund, weißer Text. Logo, Adresse, Telefon, Öffnungszeiten, Links zu Impressum/Datenschutz, Copyright.

## Technische Details

- Alle CTAs: entweder `href="tel:08084432"` oder Anchor `#kontakt` (Smooth-Scroll via CSS `scroll-behavior: smooth`).
- Formular: reines Frontend, `useState` für Felder, `toast.success("Vielen Dank! Wir melden uns in Kürze bei Ihnen.")`.
- Meta-Tags im `__root.tsx`: Title „Malerei Peter Wörndle – Malerbetrieb in Taufkirchen (Vils)", Description mit Leistungen und Standort, og:title/og:description entsprechend.
- Semantisches HTML: `<header>`, `<main>`, `<section>` mit `aria-label`, ein `<h1>`, alt-Texte auf allen Bildern.
- Responsive: Mobile-First, Breakpoints via Tailwind (`md:`, `lg:`).
- Sie-Ansprache durchgehend, keine Rabatt-/Dringlichkeits-Banner.

## Platzhalter-Seiten

`leistungen.tsx`, `ueber-uns.tsx`, `kontakt.tsx`, `impressum.tsx`, `datenschutz.tsx`: Jeweils Header + Footer wiederverwenden, mittig H1 + „Diese Seite wird in Kürze mit Inhalten gefüllt." + Zurück-Link. So sind Nav-Links nicht tot.
