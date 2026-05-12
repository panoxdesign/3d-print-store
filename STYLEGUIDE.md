# Panox Design — Style Guide

> Logo ist vorhanden aber noch nicht eingesehen. Akzentfarbe `#00C9B1` ggf. nach Logo-Vorlage anpassen.

---

## Brand-Identität

| Eigenschaft | Wert |
|---|---|
| **Shop-Name** | Panox Design |
| **Stil** | Modern & Technisch |
| **Produkte** | Dekoration & Kunst, Tech & Gaming |
| **Standard-Theme** | Dark Mode (Toggle vorhanden) |
| **Sprache** | Deutsch |
| **Tone of Voice** | Präzise, sachlich — Produkte sprechen für sich |

---

## Farbpalette

Akzentfarbe **Teal-Cyan** (`#00C9B1`) — Präzision und Technik ohne generisches Blau, überbrückt technischen Prozess und künstlerische Produkte.

### Dark Mode (Standard)

| Token | Hex | Verwendung |
|---|---|---|
| `background` | `#0C0C0E` | Seitenhintergrund |
| `surface` | `#141418` | Cards, Panels, Inputs |
| `surface-elevated` | `#1A1A22` | Dropdowns, Tooltips, Modals |
| `border` | `#1E1E28` | Trennlinien, Card-Rahmen |
| `border-subtle` | `#161620` | Sehr dezente Trennlinie |
| `foreground` | `#F0F0F4` | Primärer Text |
| `foreground-muted` | `#8B8B9A` | Sekundärer Text, Placeholder |
| `foreground-subtle` | `#52525E` | Deaktivierte Elemente |
| `primary` | `#00C9B1` | CTA-Buttons, Links, Fokus-Ring |
| `primary-hover` | `#00A896` | Hover auf Primary |
| `primary-foreground` | `#0C0C0E` | Text auf Primary-Hintergrund |
| `secondary` | `#1E1E28` | Sekundäre Buttons |
| `secondary-foreground` | `#F0F0F4` | |
| `destructive` | `#EF4444` | Fehler, Löschen |
| `success` | `#22C55E` | Erfolg, "Auf Lager" |
| `warning` | `#F59E0B` | Niedriger Lagerbestand |
| `info` | `#3B82F6` | Neutrale Informationen |

### Light Mode

| Token | Hex | Verwendung |
|---|---|---|
| `background` | `#FAFAFA` | Seitenhintergrund |
| `surface` | `#FFFFFF` | Cards, Panels |
| `surface-elevated` | `#FFFFFF` | Dropdowns (mit Shadow) |
| `border` | `#E4E4E7` | Rahmen, Trennlinien |
| `foreground` | `#09090B` | Primärer Text |
| `foreground-muted` | `#71717A` | Sekundärer Text |
| `foreground-subtle` | `#A1A1AA` | Deaktiviert |
| `primary` | `#00A896` | (dunkler für Kontrast auf Weiß) |
| `primary-hover` | `#008F7E` | |
| `primary-foreground` | `#FFFFFF` | |

### CSS Custom Properties (`globals.css`)

```css
:root {
  --background: 240 3% 6%;        /* #0C0C0E */
  --surface: 240 4% 9%;           /* #141418 */
  --surface-elevated: 240 5% 11%; /* #1A1A22 */
  --border: 240 5% 14%;           /* #1E1E28 */
  --foreground: 240 5% 95%;       /* #F0F0F4 */
  --foreground-muted: 240 5% 57%; /* #8B8B9A */
  --foreground-subtle: 240 3% 35%;/* #52525E */
  --primary: 174 100% 40%;        /* #00C9B1 */
  --primary-foreground: 240 3% 6%;
  --secondary: 240 5% 14%;
  --secondary-foreground: 240 5% 95%;
  --destructive: 0 84% 60%;
  --success: 142 71% 45%;
  --warning: 38 92% 50%;
}

.light {
  --background: 0 0% 98%;
  --surface: 0 0% 100%;
  --border: 240 6% 90%;
  --foreground: 240 10% 4%;
  --foreground-muted: 240 4% 46%;
  --foreground-subtle: 240 5% 65%;
  --primary: 174 100% 33%;        /* #00A896 */
  --primary-foreground: 0 0% 100%;
}
```

---

## Typografie

### Font-Stack

| Rolle | Font | Gewichte | Laden via |
|---|---|---|---|
| Headings / Display | Space Grotesk | 500, 600, 700 | `next/font/google` |
| Body / UI | Inter | 400, 500, 600 | `next/font/google` |
| Monospace (SKU, Bestellnr.) | JetBrains Mono | 400, 500 | `next/font/google` |

> `next/font/google` hostet Fonts selbst — DSGVO-konform, keine externe Google-Anfrage vom Browser.

### Typografische Skala

| Name | Größe | Zeilenhöhe | Gewicht | Verwendung |
|---|---|---|---|---|
| `display` | 4rem / 64px | 1.1 | 700 | Hero |
| `h1` | 2.5rem / 40px | 1.2 | 700 | Seitentitel |
| `h2` | 2rem / 32px | 1.25 | 600 | Abschnitte |
| `h3` | 1.5rem / 24px | 1.3 | 600 | Karten-Titel |
| `h4` | 1.25rem / 20px | 1.4 | 600 | Kleine Überschriften |
| `body-lg` | 1.125rem / 18px | 1.6 | 400 | Produktbeschreibungen |
| `body` | 1rem / 16px | 1.6 | 400 | Standard-Fließtext |
| `body-sm` | 0.875rem / 14px | 1.5 | 400 | Hilfstext, Captions |
| `label` | 0.75rem / 12px | 1.4 | 500 | Tags, Badges |
| `mono` | 0.875rem / 14px | 1.4 | 400 | SKU, Bestellnummer |

---

## Spacing-System

Basis: **4px Grid** (Tailwind-Standard). Max-Breite: `max-w-7xl` (1280px) mit `px-4 sm:px-6 lg:px-8`.

| Token | Wert | Tailwind | Verwendung |
|---|---|---|---|
| `space-1` | 4px | `p-1` | Icon-Abstände |
| `space-2` | 8px | `p-2` | Kompakte Abstände |
| `space-4` | 16px | `p-4` | Standard-Padding |
| `space-6` | 24px | `p-6` | Card-Padding |
| `space-8` | 32px | `p-8` | Sektions-Padding (mobile) |
| `space-12` | 48px | `p-12` | Sektions-Padding (desktop) |
| `space-16` | 64px | `p-16` | Hero-Bereiche |

---

## Border Radius

Kantiger als typische Consumer-Shops — unterstreicht den technischen Charakter.

| Token | Wert | Tailwind | Verwendung |
|---|---|---|---|
| `radius-sm` | 4px | `rounded` | Badges, Tags |
| `radius-md` | 8px | `rounded-lg` | Buttons, Inputs, Cards |
| `radius-lg` | 12px | `rounded-xl` | Modals, Dialogs |
| `radius-full` | 9999px | `rounded-full` | Avatare, Toggle |

> Kein `rounded-2xl` / `rounded-3xl` — zu weich für diesen Look.

---

## Schatten & Elevation

Im Dark Mode: Borders + dezente Glows statt Schatten.

| Stufe | Dark Mode | Light Mode |
|---|---|---|
| Flat (Cards) | `border border-border` | `border border-border shadow-sm` |
| Raised (Dropdowns) | `border border-border/60 shadow-lg shadow-black/40` | `shadow-md` |
| Overlay (Modals) | `shadow-2xl shadow-black/60` | `shadow-2xl` |
| Focus Ring | `ring-2 ring-primary ring-offset-2 ring-offset-background` | gleich |
| Primary Glow (CTA hover) | `shadow-[0_0_20px_rgba(0,201,177,0.15)]` | – |

---

## Komponenten

### Buttons

```
Primary:     bg-primary text-primary-foreground hover:bg-primary-hover
             sm: h-8 px-3 text-sm | md: h-10 px-4 | lg: h-12 px-6 text-base
             Radius: rounded-lg

Secondary:   bg-secondary border border-border hover:border-primary/40

Ghost:       bg-transparent hover:bg-surface text-foreground-muted hover:text-foreground

Destructive: bg-destructive text-destructive-foreground

Icon-only:   quadratisch, gleiche Höhe wie Variante
```

### Inputs & Forms

```
Input:       bg-surface border border-border rounded-lg px-3 h-10
             Focus:  border-primary ring-1 ring-primary
             Error:  border-destructive
             Placeholder: text-foreground-subtle

Label:       text-sm font-medium mb-1.5
Error-Text:  text-sm text-destructive mt-1
```

### Produkt-Card

```
Container:   bg-surface border border-border rounded-xl overflow-hidden
             Hover: border-primary/30 transition-colors duration-150

Bild:        aspect-square w-full object-cover bg-surface-elevated

Content (p-4):
  Kategorie: text-xs text-foreground-muted mb-1  (Badge-Style)
  Name:      text-base font-semibold
  Preis:     text-base font-semibold text-primary
  Strike:    text-sm text-foreground-muted line-through
  Stock:     Badge unter Preis
```

### Header

```
Höhe:        h-16 (64px)
Hintergrund: bg-background/80 backdrop-blur-md
Border:      border-b border-border
Position:    sticky top-0 z-50

Links:       Logo
Mitte:       Nav-Links (text-sm font-medium, gap-6)
             Aktiv: text-primary | Inaktiv: text-foreground-muted hover:text-foreground
Rechts:      ThemeSwitcher | Cart-Icon (Badge: bg-primary rounded-full) | User-Icon
```

### Badges

```
Kategorie:       bg-surface-elevated text-foreground-muted border border-border rounded px-2 py-0.5 text-xs

Stock:
  Auf Lager:     bg-success/10 text-success border-success/20
  Niedrig:       bg-warning/10 text-warning border-warning/20
  Ausverkauft:   bg-foreground-subtle/10 text-foreground-subtle
  Auf Bestellung:bg-primary/10 text-primary border-primary/20

Rabatt:          bg-destructive/10 text-destructive border-destructive/20
```

---

## Icons

**Bibliothek:** Lucide React (in Shadcn/ui enthalten)

| Kontext | Icon |
|---|---|
| Warenkorb | `ShoppingCart` |
| Account | `User` |
| Suche | `Search` |
| Menü (Mobile) | `Menu` |
| Schließen | `X` |
| Dark Mode | `Moon` |
| Light Mode | `Sun` |
| Hinzufügen | `Plus` |
| Entfernen | `Minus` |
| Löschen | `Trash2` |
| Erfolg | `Check` |
| Fehler | `AlertCircle` |
| Stern | `Star` |
| Versand | `Truck` |
| Blog | `FileText` |
| Bestellung | `Package` |

**Größen:** `size-4` inline · `size-5` Buttons · `size-6` Navigation

---

## Produktbilder

| Eigenschaft | Spezifikation |
|---|---|
| Hintergrund | Dunkel (#141418) oder neutrales Grau — kein Weiß |
| Seitenverhältnis | 1:1 (Karten), 4:3 (Detailseite), 16:9 (Hero/Blog) |
| Min. Auflösung | 1200×1200px |
| Format | WEBP bevorzugt, JPEG als Fallback |
| Freistellung | Produkt nimmt 70–85% der Fläche ein |

---

## Animationen & Transitions

Subtil und schnell — kein Bounce, keine Aufmerksamkeits-Animationen.

| Element | Dauer | Easing |
|---|---|---|
| Hover-Farben | 150ms | ease-out |
| Card hover scale | scale-[1.01] 150ms | ease-out |
| Theme-Wechsel | 200ms | ease-in-out |
| Drawer öffnen | 300ms | ease-out |
| Modal öffnen | 200ms | ease-out |
| Skeleton | Pulse 1500ms | linear |

```css
/* Theme-Wechsel ohne Flackern */
*, *::before, *::after {
  transition: background-color 200ms ease-in-out,
              border-color 200ms ease-in-out,
              color 150ms ease-in-out;
}
```

---

## Layout-Raster

| Breakpoint | Spalten | Gutter |
|---|---|---|
| Desktop ≥1280px | 12 | 32px |
| Tablet 768–1279px | 8 | 24px |
| Mobile <768px | 4 | 16px |

**Produktraster:** Desktop: 4 Spalten · Tablet: 2–3 · Mobile: 2 (sehr klein: 1)

---

## Offene Punkte

- [ ] Logo ansehen → Primärfarbe `#00C9B1` ggf. anpassen
- [ ] Favicon (SVG oder ICO)
