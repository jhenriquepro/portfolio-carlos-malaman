---
name: Carlos Malaman Portfolio
description: Matte obsidian collector game-zine wrapped in a committed saturated violet obi action band, scanline-textured Anton cream display masthead, and interlocked die-cut CM sticker monogram.
colors:
  obsidian-ink: "#110F18"
  recess-black: "#0C0A12"
  shorts-band-ink: "#14111D"
  plum-slate: "#181524"
  plum-slate-alt: "#211C33"
  plum-elevated: "#28223D"
  obi-violet: "#5B2BE0"
  sticker-violet: "#6D3BF2"
  violet-deep: "#431CB3"
  violet-tint: "rgba(91, 43, 224, 0.18)"
  editorial-cream: "#F4EDE0"
  cream-soft: "#E3DACB"
  pure-white: "#FFFFFF"
  lavender-mist: "#D4CCE0"
  muted-lilac: "#B6ACC7"
  obi-note-lilac: "#E6DEFF"
  catalog-gold: "#D8B45A"
  catalog-gold-ink: "#2B2210"
  rule-subtle: "rgba(244, 237, 224, 0.16)"
  rule-medium: "rgba(244, 237, 224, 0.30)"
  rule-strong: "rgba(244, 237, 224, 0.62)"
typography:
  display-hero:
    fontFamily: "'Anton', 'Arial Narrow', Impact, sans-serif"
    fontSize: "clamp(3.35rem, 15vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.015em"
  display-section:
    fontFamily: "'Anton', 'Arial Narrow', Impact, sans-serif"
    fontSize: "clamp(2.4rem, 10.5vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.015em"
  headline-obi:
    fontFamily: "'Anton', 'Arial Narrow', Impact, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0.02em"
  index-numeral:
    fontFamily: "'Anton', 'Arial Narrow', Impact, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.1
    fontFeature: "tnum"
  title-card:
    fontFamily: "'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  body-compact:
    fontFamily: "'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
  ui-action:
    fontFamily: "'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  label-micro:
    fontFamily: "'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "8px"
  circle: "50%"
spacing:
  gutter-mobile: "18px"
  gutter-tablet: "28px"
  gutter-desktop: "36px"
  header-mobile: "64px"
  header-desktop: "72px"
  container-max: "1220px"
  section-y-mobile: "56px"
  section-y-desktop: "76px"
  card-gap: "18px"
  touch-min: "44px"
components:
  brand-lockup:
    textColor: "{colors.editorial-cream}"
    height: "{spacing.touch-min}"
  lang-toggle:
    backgroundColor: "{colors.plum-slate}"
    textColor: "{colors.editorial-cream}"
    typography: "{typography.ui-action}"
    rounded: "{rounded.sm}"
    padding: "0 11px"
    height: "{spacing.touch-min}"
  lang-toggle-hover:
    backgroundColor: "{colors.plum-slate-alt}"
  obi-band:
    backgroundColor: "{colors.obi-violet}"
    textColor: "{colors.editorial-cream}"
    rounded: "{rounded.sm}"
    padding: "14px"
  button-obi-primary:
    backgroundColor: "{colors.editorial-cream}"
    textColor: "{colors.obsidian-ink}"
    typography: "{typography.ui-action}"
    rounded: "{rounded.sm}"
    padding: "10px 10px"
    height: "48px"
  button-obi-primary-hover:
    backgroundColor: "{colors.pure-white}"
  button-obi-dark:
    backgroundColor: "{colors.obsidian-ink}"
    textColor: "{colors.editorial-cream}"
    typography: "{typography.ui-action}"
    rounded: "{rounded.sm}"
    padding: "10px 10px"
    height: "48px"
  button-obi-dark-hover:
    backgroundColor: "{colors.plum-slate-alt}"
  button-obi-discord:
    backgroundColor: "rgba(17, 15, 24, 0.34)"
    textColor: "{colors.editorial-cream}"
    typography: "{typography.ui-action}"
    rounded: "{rounded.sm}"
    padding: "11px 16px"
    height: "48px"
  button-obi-discord-hover:
    backgroundColor: "rgba(17, 15, 24, 0.56)"
  button-primary:
    backgroundColor: "{colors.obi-violet}"
    textColor: "{colors.editorial-cream}"
    typography: "{typography.ui-action}"
    rounded: "{rounded.sm}"
    padding: "10px 10px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.sticker-violet}"
  button-secondary:
    backgroundColor: "{colors.plum-slate-alt}"
    textColor: "{colors.editorial-cream}"
    typography: "{typography.ui-action}"
    rounded: "{rounded.sm}"
    padding: "10px 10px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.plum-elevated}"
  portfolio-card:
    backgroundColor: "{colors.plum-slate}"
    textColor: "{colors.editorial-cream}"
    typography: "{typography.title-card}"
    rounded: "{rounded.sm}"
  short-card:
    backgroundColor: "{colors.plum-slate}"
    textColor: "{colors.editorial-cream}"
    rounded: "{rounded.sm}"
    width: "176px"
  contact-discord-card:
    backgroundColor: "{colors.obi-violet}"
    textColor: "{colors.editorial-cream}"
    rounded: "{rounded.sm}"
    padding: "20px"
  contact-channel-row:
    backgroundColor: "{colors.plum-slate}"
    textColor: "{colors.editorial-cream}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
    height: "68px"
  contact-channel-row-hover:
    backgroundColor: "{colors.plum-slate-alt}"
  modal-dialog:
    backgroundColor: "{colors.plum-slate}"
    textColor: "{colors.editorial-cream}"
    rounded: "{rounded.sm}"
    width: "920px"
  modal-close:
    backgroundColor: "{colors.obsidian-ink}"
    textColor: "{colors.editorial-cream}"
    rounded: "{rounded.sm}"
    size: "{spacing.touch-min}"
  modal-close-hover:
    backgroundColor: "{colors.obi-violet}"
---

# Design System: Carlos Malaman Portfolio

## Overview
**Creative North Star: "The Game-Zine Obi"**

Carlos Malaman Portfolio is structured as a matte obsidian collector game-zine wrapped in a committed, saturated violet obi action band. Inspired by physical Japanese tankobon wraparound strips and print gaming editorial spreads, the interface puts live showreel motion and giant scanline-textured cream display lettering up front, then belts the hero and contact sections with unmistakable violet action blocks so YouTube creators arriving from Discord or X outreach links can judge editing craft and act on screen one.

Every surface is grounded in dry print ink, sharp structural hairlines, and tactile color blocking rather than web-template gloss. The system explicitly rejects glowing dark-purple AI SaaS aesthetics, neon drop shadows, glassmorphic card grids, fake video-editor HUD chrome (timecode strips, faux transport bars, timeline scrubbers), generic link-in-bio blocks, and fabricated social proof. Authority is carried strictly by real edits, crisp pacing, and an original die-cut inline-SVG `"CM"` sticker monogram with cinema perforations and a gold play triangle.

**Asset Provenance:** Every shipping raster asset on the public portfolio is a verified real owner asset with zero AI-generated rasters shipped: the editor portrait (`WebsiteIA/assets/images/profile/carlos-malaman.webp` transcoded from `carlos-malaman.png`, with PNG fallback and OG social card), four workflow tool icons (`premiere-pro.png`, `after-effects.png`, `photoshop.png`, `frame-io.png`), two language flag icons (`us.png`, `br.png`), and the static showreel fallback poster (`showreel-poster.webp`) extracted directly from the owner's raw `Compilado 1-.mp4` showreel source.

**Key Characteristics:**
- Matte obsidian ink ground (`#110F18`) layered with deep plum slate cards (`#181524`) and crisp warm cream borders instead of blurred glows.
- Page-scale saturated Obi Violet (`#5B2BE0`) committed exclusively to the Hero obi action band and the priority Discord contact card.
- Real selectable HTML `Anton` display lettering in Editorial Cream (`#F4EDE0`) textured with an inline SVG horizontal scanline mask (`4px x 3px`).
- Die-cut `"CM"` inline-SVG sticker monogram tilted `-4deg` with high-legibility geometric `C` and `M` strokes (crisp down to 32 px), four bottom filmstrip perforations, and a Catalog Gold (`#D8B45A`) play triangle.
- Mobile-first ergonomics (`min-width` progression, `44px` minimum touch targets, zero horizontal overflow) with all primary Hero CTAs visible above the fold on `360x800` and `390x844` screens.

## Colors
A high-contrast matte dark-ink palette anchored by committed brand violet, warm paper cream, and surgical catalog gold.

### Primary
- **Obi Violet** (`#5B2BE0`, `--violet`): Committed page-scale action surface for the Hero obi strip (`.hero__obi`), priority Discord contact card (`.contatos__card`), primary button fills (`.btn--primario`), play medallions (`.video__play__badge`, `.short__play__badge`), language stamp (`.hero__frame__stamp`), and text selection.
- **Sticker Violet** (`#6D3BF2`, `--violet-bright`): Brighter violet fill for the die-cut `"CM"` inline-SVG sticker badge, primary button hover states, active carousel motion indicator dot, and scrollbar thumb hover.
- **Violet Deep** (`#431CB3`, `--violet-deep`): Deeper violet companion tone reserved for pressed or recessed brand-violet states.
- **Violet Tint** (`rgba(91, 43, 224, 0.18)`, `--violet-tint`): Low-opacity brand wash available for subtle violet surface tinting without losing matte ink legibility.

### Secondary
- **Catalog Gold** (`#D8B45A`, `--gold`): Surgical editorial accent used strictly for portfolio catalog numerals (`01`, `02`), featured card borders and badges, the `"Workflow Stack"` section label, paused carousel indicator state, modal timestamp start badges, error state borders, and the `"CM"` sticker play triangle.
- **Catalog Gold Ink** (`#2B2210`, `--gold-deep`): High-contrast dark ink paired directly atop Catalog Gold fills (`.video__featured__badge`).

### Neutral
- **Obsidian Ink** (`#110F18`, `--bg-ink`): Primary document canvas, dark CTA fills inside the violet obi (`.btn--obi-dark`), tool chips, channel icon boxes, modal close button, modal footer bar, and dark text on cream surfaces (`--text-on-cream`).
- **Recess Black** (`#0C0A12`): Deepest matte recess for the page footer (`.rodape`) and unplayed 16:9 / 9:16 video thumbnail frames.
- **Shorts Band Ink** (`#14111D`): Subtle tonal step separating the dual-track Shorts & Reels band (`.shorts`) from surrounding Obsidian Ink sections.
- **Plum Slate** (`#181524`, `--bg-surface`): Primary card and container surface for portfolio cards, short cards, portrait frame, secondary contact channel rows, modal dialog shell, mobile navigation drawer, and header controls.
- **Plum Slate Alt** (`#211C33`, `--bg-surface-alt`): Hover surface for interactive dark cards, navigation drawer links, language toggle, secondary buttons, and modal timestamp pill backgrounds.
- **Plum Elevated** (`#28223D`, `--bg-elevated`): Highest matte neutral step used for secondary button hover states.
- **Editorial Cream** (`#F4EDE0`, `--cream`): Primary ink (`--text-primary`, `--text-on-violet`), scanline display mastheads, primary obi CTA fill (`.btn--obi-primary`), active border strokes, focus outlines, and sticker outlines.
- **Soft Cream** (`#E3DACB`, `--cream-soft`): Warm secondary cream reserved for the Hero positioning subtitle directly over the dark showreel scrim.
- **Pure White** (`#FFFFFF`): Crisp lift fill exclusively on `.btn--obi-primary:hover`.
- **Lavender Mist** (`#D4CCE0`, `--text-secondary`): Secondary body copy, section subtitles, navigation links, card tool pills, modal fallback text, and footer role text.
- **Muted Lilac** (`#B6ACC7`, `--text-muted`): Metadata captions, channel handle subtitles, footer credit copy, and admin link text.
- **Obi Note Lilac** (`#E6DEFF`, `--text-on-violet-muted`): Secondary description copy placed directly on Obi Violet cards (`.contatos__card__nota`) to preserve WCAG AA contrast.
- **Subtle / Medium / Strong Cream Rules** (`rgba(244, 237, 224, 0.16)`, `0.30`, `0.62`): Hairline structural dividers across sections, cards, inputs, and controls.

### Named Rules
**The Obi Commitment Rule.** When Obi Violet (`#5B2BE0`) appears as a container surface, it must commit as a solid, high-contrast block framed by a `1.5px` Editorial Cream border (`#F4EDE0`)—never diluted into translucent violet gradients, blurred halos, or decorative background blobs.

**The Surgical Gold Rule.** Catalog Gold (`#D8B45A`) is capped at small catalog markers (index numerals, featured borders/badges, timestamp badges, workflow label, and sticker play triangle) so it never competes with Obi Violet for primary action hierarchy.

**The Zero-Neon Rule.** Never apply violet or gold `box-shadow` glows, `text-shadow` blooms, or animated neon borders; contrast and emphasis come strictly from matte ink layering and crisp cream rules.

## Typography
**Display Font:** `'Anton', 'Arial Narrow', Impact, sans-serif` — Heavy condensed single-weight uppercase lettering that gives the Hero masthead, section headers, and catalog numbers the punch of a vintage print magazine cover.
**Body & UI Font:** `'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif` — Crisp neo-grotesque sans-serif loaded at weights `500`, `600`, and `700` for high-legibility descriptions, buttons, navigation, and metadata across mobile and desktop.

### Hierarchy
- **Display Hero** (`Anton`, `400`, `clamp(3.35rem, 15vw, 5.75rem)`, line-height `0.9`, tracking `0.015em`): Two-line stacked `CARLOS` / `MALAMAN` hero masthead rendered with `.scanline-display`.
- **Display Section** (`Anton`, `400`, `clamp(2.4rem, 10.5vw, 4.25rem)`, line-height `0.94`, tracking `0.015em`): Major section headings (`Portfolio`, `Shorts & Reels`, `Ready for your next edit?`, `Selected Channels`) rendered with `.scanline-display`.
- **Headline Obi** (`Anton`, `400`, `1.75rem`, line-height `1.02`, tracking `0.02em`, uppercase): Priority Discord card headline inside `.contatos__card` without scanline masking so it remains sharp at compact scale.
- **Index Numeral** (`Anton`, `400`, `1.25rem`, line-height `1.1`, `tabular-nums`): Two-digit catalog numbering (`01`, `02`, `03`) in Catalog Gold beside each portfolio card title.
- **Title Card** (`Archivo`, `700`, `1.0625rem`, line-height `1.3`): Portfolio card titles (clamped to 2 lines); Shorts titles step cleanly to `0.9375rem` and modal titles to `1rem`.
- **Body** (`Archivo`, `500`, `1rem`, line-height `1.55`, max-measure `52ch`–`60ch`): Document base and section/hero subtitles (`0.96875rem` mobile, `1.0625rem` desktop hero).
- **Body Compact** (`Archivo`, `500`, `0.875rem`, line-height `1.45`): Contact card notes, Discord brief tip, and footer metadata.
- **UI Action** (`Archivo`, `700`, `0.8125rem` mobile / `0.84375rem` tablet+, line-height `1.2`, tracking `0.05em`–`0.08em`, uppercase): All primary/secondary CTA buttons, language toggle, desktop nav links, carousel motion button, and back-to-top button.
- **Label Micro** (`Archivo`, `700` / `600`, `0.75rem`, line-height `1.2`, tracking `0.06em`–`0.1em`, `tabular-nums` on durations/timestamps): Service tags, workflow stack header, featured badges, tool pills, and duration/start-time badges.

### Named Rules
**The Scanline Restraint Rule.** Apply `.scanline-display` (`mask-image` horizontal `4px x 3px` SVG scanline bands at `100%` and `78%` opacity) strictly to large `Anton` display titles (`#apresentacao .hero__titulo` and `.section__titulo`) as real selectable HTML text—never rasterize headings and never apply scanlines to body prose, buttons, card titles, or micro-labels.

## Layout
Mobile-first (`min-width`) CSS progression designed from `360x800` and `390x844` upward so every touch target meets `>= 44x44px`, horizontal overflow stays strictly zero (`overflow-x: clip`), and iOS safe areas (`env(safe-area-inset-*)`) are honored on the fixed header, mobile drawer, section gutters, and footer.

- **Container & Gutters:** Centered `.cabecalho__inner`, `.hero__container`, `.section__inner`, and `.rodape__inner` capped at `1220px` (`--container-max`), with horizontal gutters scaling from `18px` (mobile) to `28px` (`>= 680px`) and `36px` (`>= 900px`).
- **Header & Navigation:** Fixed `64px` top bar (`72px` at `>= 900px`) with the CM sticker lockup on the left and visible `EN/PT` switch + `44x44px` menu toggle on the right. Below `900px`, navigation opens in a right-hand `min(300px, 84vw)` drawer; at `>= 900px`, links inline into the top bar and the hamburger hides. No vertical `#timeline-nav` rail is rendered.
- **Hero First-Fold & Desktop Spread:** On mobile (`< 900px`), `.hero__principal` stacks the scanline `H1`, positioning subtitle, and full-width violet `.hero__obi` action band (`View Portfolio` + `YTJobs` in a `1.38fr / 0.86fr` row, `Message on Discord` full-width below) strictly above the fold, while the `4:3` framed portrait and 2x2 workflow stack unfold below. At `>= 680px`, `.hero__perfil` arranges portrait and workflow side-by-side (`1fr 1fr`). At `>= 900px`, `.hero__container` becomes an asymmetric two-column editorial spread (`minmax(0, 1.32fr) minmax(300px, 370px)`, `40px` gap) with a `1:1` square portrait frame.
- **Section Rhythm & Grids:** Sections alternate `56px` vertical padding on mobile and `76px` at `>= 900px`, separated by `1px` subtle cream rules (with a `2px` medium rule terminating the hero).
  - **Portfolio (`.portfolio__grade`):** `1` column (`18px` gap) -> `2` columns at `>= 680px` (`20px` gap) -> `3` columns at `>= 1080px` (`22px` gap).
  - **Shorts & Reels (`.shorts`):** Full-bleed dual opposing horizontal tracks (`14px` card gap, `16px` row gap) with `9:16` cards scaling from `176px` (mobile) to `210px` (`>= 680px`) and `232px` (`>= 1080px`).
  - **Contact (`.contatos__grid`):** Single column on mobile placing the violet Discord priority card first above Email, X/Twitter, and YTJobs; asymmetric `minmax(0, 1.25fr) minmax(0, 1fr)` split (`24px` gap) at `>= 900px`.

## Elevation & Depth
Depth is achieved through dry tonal stepping (`#0C0A12` -> `#110F18` -> `#14111D` -> `#181524` -> `#211C33` -> `#28223D`) paired with crisp `1px`–`1.5px` warm cream hairlines. Ambient shadows are matte, dark-tinted, and reserved strictly for detached focal blocks (the violet obi, framed portrait, play medallions, priority Discord card, and open video modal).

**Shadow Vocabulary:**
- **Soft Lift (`--shadow-soft`):** `0 12px 28px rgba(6, 4, 12, 0.45)` — Grounding drop shadow beneath `.hero__obi`, `.hero__frame`, `.video__play__badge`, and `.contatos__card`.
- **Modal Elevation (`--shadow-modal`):** `0 24px 64px rgba(4, 3, 9, 0.78)` — Deep separation for `.video-modal__dialog` over the `rgba(8, 6, 14, 0.88)` full-screen backdrop.
- **Translucent Header Veil:** `rgba(17, 15, 24, 0.88)` (strengthening to `0.96` on `.scrollado`) with `backdrop-filter: blur(10px)` so scrolled content never collides with navigation labels.
- **Showreel Scrim:** `linear-gradient(180deg, rgba(17, 15, 24, 0.74) 0%, rgba(17, 15, 24, 0.64) 44%, rgba(17, 15, 24, 0.94) 100%)` layered over the `0.42`-opacity looping showreel strictly inside `#apresentacao` to lock WCAG AA readability across every frame.

### Named Rules
**The Structural Hairline Rule.** Separate matte surfaces with crisp `1px` (`--border-subtle`) or `1.5px` (`--border-medium`, `--cream`, `--gold`) borders rather than drop shadows on standard cards; cards lift only `-2px` to `-3px` on hover while tightening their border to full Editorial Cream (`#F4EDE0`).

## Shapes
Every geometric surface follows a tight print-cut silhouette: `4px` corner radius (`--radius-sm`) across cards, buttons, obi containers, tool chips, portrait frames, duration/featured badges, and the video modal dialog. The secondary `8px` radius (`--radius-md`) is kept in the token scale without softening core zine modules. True circles (`50%`) are reserved exclusively for circular media play medallions (`54px` horizontal, `44px` vertical), `18px` circular language flags, and the `9px` carousel motion status dot.

Border textures reinforce the physical zine obi metaphor: committed violet surfaces and the modal shell carry `1.5px solid #F4EDE0` framing, whereas the Hero Discord strip (`1.5px dashed rgba(244, 237, 224, 0.85)`) and the Discord contact brief tip (`1px dashed rgba(244, 237, 224, 0.72)`) use dashed tear-off rules that snap to solid cream on hover. The `"CM"` brand sticker breaks the orthogonal grid with a `-5deg` rotated rounded ticket (`rx="10"`) backed by a hard `2.5px` offset black cut-shadow (`#090710`).

## Components

### Brand Lockup & Header Navigation
An unmistakable die-cut print mark paired with an unobtrusive matte navigation bar.
- **Anatomy:** `.cabecalho__logo` pairs the `44x35px` inline-SVG `.brand-sticker` (`viewBox="0 0 68 56"`, `#6D3BF2` body, `3.6` `#F4EDE0` stroke, three left film perforations, interlocked cream `C` and `M` with `#6D3BF2` knockout halo, `#D8B45A` play triangle) with uppercase `Archivo` `700` `0.9375rem` wordmark (`Carlos Malaman`).
- **Navigation States:** Links sit inside `.cabecalho__menu` (`48px` tall drawer rows on mobile, `44px` inline pills at `>= 900px`) in `#D4CCE0`; hover and `.ativo` highlight with `#F4EDE0` ink, `#211C33` fill, and `--border-medium` outline. Hovering `.cabecalho__logo` tilts `.brand-sticker` `rotate(3deg) scale(1.04)`. Focus displays the global `2px solid #F4EDE0` outline (`3px` offset).

### Language Toggle
Always-visible bilingual control built for instant one-tap EN/PT switching.
- **Shape & Roles:** `44px` minimum height and width, `0 11px` padding, `4px` radius, `#181524` surface, `1.5px solid rgba(244, 237, 224, 0.30)` border, `18x18px` circular flag image, and `0.8125rem` uppercase `700` cream code (`EN` / `PT`).
- **States:** Hover switches background to `#211C33` and border to `#F4EDE0`; `:focus-visible` shows a `2px solid #F4EDE0` ring.

### Hero Violet Obi Action Band
The signature wraparound conversion belt anchoring the mobile first screen.
- **Shape & Roles:** `.hero__obi` fills solid Obi Violet (`#5B2BE0`) with a `1.5px solid #F4EDE0` frame, `4px` radius, `--shadow-soft`, and responsive padding (`14px` mobile, `20px` tablet, `22px 24px` desktop).
- **Composition:** `.hero__acoes` arranges a two-column top grid (`minmax(0, 1.38fr) minmax(0, 0.86fr)` mobile, `1.2fr 0.8fr` tablet+, `10px` gap) holding `View Portfolio` (`.btn--obi-primary`) and `YTJobs` (`.btn--obi-dark`), followed by a full-width `grid-column: 1 / -1` `Message on Discord` bar (`.btn--obi-discord`).

### Buttons
Crisp `48px`-tall uppercase action bars (`4px` radius, `1.5px` border, `0.8125rem` mobile / `0.84375rem` tablet+ `Archivo 700`, `0.05em` tracking, `10px` mobile / `11px 16px` tablet+ padding) with `17px` square-stroke icons.
- **Obi Primary (`.btn--obi-primary`):** Editorial Cream (`#F4EDE0`) fill, Obsidian Ink (`#110F18`) text; hover lifts `-1px` to `#FFFFFF`.
- **Obi Dark (`.btn--obi-dark`):** Obsidian Ink (`#110F18`) fill, Editorial Cream text; hover shifts to `#211C33` with a `#F4EDE0` border and `-1px` lift.
- **Obi Discord Strip (`.btn--obi-discord`):** `rgba(17, 15, 24, 0.34)` ink wash, Editorial Cream text, `1.5px dashed rgba(244, 237, 224, 0.85)` border, `11px 16px` padding, space-between icon alignment; hover darkens to `rgba(17, 15, 24, 0.56)` and locks border to solid `#F4EDE0`.
- **Standard Primary & Secondary (`.btn--primario`, `.btn--secundario`):** Primary uses `#5B2BE0` fill + `#F4EDE0` border (hover `#6D3BF2`); Secondary uses `#211C33` fill + `--border-medium` border (hover `#28223D` + `#F4EDE0` border). All buttons press down `translateY(1px)` on `:active` and use `2px solid #F4EDE0` on `:focus-visible`.

### Editor Portrait Frame & Workflow Stack
An editorial bio plate paired with a compact four-tool production grid.
- **Portrait Frame (`.hero__frame`):** `#181524` shell, `1.5px solid #F4EDE0` border, `4px` radius, `--shadow-soft`, `4:3` mobile / `1:1` desktop image crop (`object-position: center 20%`), and a `12px 14px` footer strip carrying the role caption and `#5B2BE0` `EN · PT` stamp.
- **Workflow Stack (`.ferramentas`):** `rgba(24, 21, 36, 0.92)` panel, `1px` subtle cream rule, `14px` (`18px` tablet+) padding, Catalog Gold uppercase label (`0.75rem`, `0.1em` tracking), and a 2x2 grid of `#110F18` tool tiles (`8px 10px` padding, `20px` icons).

### Portfolio Card
Catalog-indexed 16:9 video showcase card built for zero-iframe initial loads.
- **Anatomy:** `.video__card` (`#181524`, `1.5px solid` `--border-subtle`, `4px` radius) wraps a full-card button trigger containing a `16:9` `#0C0A12` thumbnail stage, centered `54x54px` circular Obi Violet play medallion (`2px solid #F4EDE0`), optional bottom-right duration pill (`rgba(17, 15, 24, 0.9)`, `tabular-nums`), optional top-left Catalog Gold featured badge (`#D8B45A` / `#2B2210`), and `14px 16px 16px` metadata block with a Catalog Gold `Anton` two-digit index (`01`), `Archivo 700` title, and `#110F18` tool pills.
- **States:** `.video__card--featured` uses a `1.5px solid #D8B45A` border; hover lifts `-3px`, switches border to `#F4EDE0`, scales thumbnail `1.03`, and scales the play medallion `1.08` in `#6D3BF2`. Loading uses `16:11` `.video__skeleton` placeholders; empty/error uses `.section__state` (`#D8B45A` border on error).

### Shorts & Reels Card & Motion Control
Vertical 9:16 retention showcase with explicit user motion control.
- **Card (`.short__card`):** `176px` (`210px` tablet, `232px` wide) width, `#181524` surface, `1.5px` subtle rule (`#D8B45A` when featured), `4px` radius, `9:16` thumbnail with `44x44px` Obi Violet play medallion, and `12px` padded 2-line title footer; hover lifts `-2px` with a `#F4EDE0` border.
- **Pause Control (`.shorts__pause__btn`):** `44px` tall, `0 16px` padding, `#181524` surface, `1.5px` medium rule, and a `9px` status dot (`#6D3BF2` active). When `aria-pressed="true"`, the border switches to `dashed #D8B45A` and the dot turns `#D8B45A`.

### Priority Discord Contact Card & Secondary Channels
Direct-outreach conversion module mirroring the Hero obi hierarchy.
- **Priority Card (`.contatos__card`):** Solid `#5B2BE0` surface, `1.5px solid #F4EDE0` frame, `4px` radius, `20px` (`28px` desktop) padding, `--shadow-soft`, `60x60px` framed portrait, `Anton` `1.75rem` title, `#E6DEFF` subnote, dashed `rgba(17, 15, 24, 0.3)` brief-tip callout, and full-width `.btn--obi-primary` Discord CTA.
- **Channel Rows (`.contatos__rede`):** `68px` min-height, `14px 16px` padding, `#181524` surface, `1.5px` subtle rule, `42x42px` `#110F18` icon square, label + detail stack, and `18px` diagonal arrow; hover lifts `-2px` onto `#211C33` with a `#F4EDE0` border.

### Accessible Video Player Modal
On-demand 16:9 / 9:16 player shell with strict focus trapping and external watch fallback.
- **Anatomy:** `.video-modal__dialog` (`min(920px, 100%)` horizontal, `min(410px, 100%)` vertical, `max-height: 92svh`, `#181524`, `1.5px solid #F4EDE0`, `4px` radius, `--shadow-modal`) stacks a `12px 14px 12px 16px` header (title + `44x44px` `#110F18` close button turning `#5B2BE0` on hover), a `#07060C` `16:9` or `9:16` (`max-height: 68svh`) iframe/fallback stage, and a `#110F18` footer (`10px 16px`) carrying an optional Catalog Gold `Starts at` badge (`tabular-nums`) and `44px`-tall external watch link.

## Do's and Don'ts

### Do:
- **Do** keep the Hero violet obi action band (`.hero__obi`) holding `View Portfolio`, `YTJobs`, and `Message on Discord` completely visible above the fold on `360x800` and `390x844` mobile viewports ahead of the portrait and workflow stack.
- **Do** apply `.scanline-display` exclusively to large `Anton` display headings (`#apresentacao .hero__titulo` and `.section__titulo`) as real selectable HTML text over high-contrast matte ink or the hero scrim.
- **Do** commit Obi Violet (`#5B2BE0`) strictly to solid action surfaces (`.hero__obi`, `.contatos__card`, primary CTAs, play medallions) framed with `1.5px` Editorial Cream (`#F4EDE0`) borders.
- **Do** reserve Catalog Gold (`#D8B45A`) for small catalog markers (`01` indices, featured badges/borders, workflow stack label, timestamp pills, paused state, and CM sticker play triangle).
- **Do** enforce `>= 44x44px` interactive targets, `2px solid #F4EDE0` `:focus-visible` rings, `env(safe-area-inset-*)` padding, EN/PT `data-i18n` parity, and `prefers-reduced-motion: reduce` fallbacks on every new control.
- **Do** ship only verified real owner rasters (`carlos-malaman.png`, 4 tool PNGs, 2 flag PNGs, and `showreel-poster.webp` extracted from `Compilado 1-.mp4`) and inline SVGs for marks and UI icons.

### Don't:
- **Don't** add neon violet/gold glows, glassmorphic blur cards, floating gradient orbs, or fake editing-suite HUD chrome (timecode strips, timeline scrubbers, faux playheads, or desktop `#timeline-nav` rails).
- **Don't** apply `.scanline-display` to body copy, buttons, navigation items, card titles, or micro-labels, and never rasterize display headlines into images.
- **Don't** place `<iframe>` video embeds on initial page load or use `position: fixed` for the hero background showreel; keep showreel playback scoped strictly inside `#apresentacao` with static poster fallback.
- **Don't** fabricate client logos, testimonials, view/subscriber counters, verification badges, contact forms, or 3D modeling service claims.
- **Don't** ship AI-generated raster imagery or copy reference screenshots from `briefing-redesign/` into `WebsiteIA/`.
- **Don't** introduce frameworks, Tailwind, bundlers, or CSS changes that break `/admin`, Firestore sync, or existing public DOM hooks.
