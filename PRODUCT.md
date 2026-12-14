# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience:** International content creators, YouTubers, and influencers with established or growing channels (paying in strong currency) who already know what kind of editor they need — especially in geek culture and finance-adjacent long-form/short-form niches.
- **Secondary audience:** High-ticket Brazilian creators looking for storytelling-driven editing.
- **Explicitly excluded:** Low-ticket Brazilian paid-traffic work and Brazilian marketing agencies.

## Product Purpose

Build authority for video editor **Carlos Malaman** and convert qualified prospects into direct conversations. Most visitors arrive after active outreach (Discord or X/Twitter DMs) and need to locate the portfolio, evaluate editing quality/niche fit within the first 10 seconds, and initiate contact without friction. Success means clients arrive already confident in his style and niche — avoiding generic link-in-bio impressions (such as Carrd) and filtering out off-niche inquiries.

## Positioning

Storytelling-first, fluid-pacing video editor focused on geek culture (with crossover into finance-style narrative edits), combining **Video Editing**, **Motion Design**, and **Sound Design** with fast responsiveness and strict deadline reliability. Backed by a live, self-managed video catalog so new work goes public immediately without code deploys.

## Operating Context

- Visitors frequently open the portfolio on mobile phones or desktop straight from Discord/X outreach links, inspect portfolio edits and Shorts first, and then message Carlos directly.
- **Preferred contact channel:** Discord (clients are guided to send a reference video link and a brief description during the conversation, not via a site form). Secondary channels: direct `mailto:` email and X/Twitter.
- **Hero CTAs (confirmed):** Primary CTA leads to `#portfolio`; secondary actions include the verified YTJobs profile (`https://ytjobs.co/talent/profile/460813`) and direct Discord contact (`https://discord.com/users/339684592829202443`, opening in a new tab to minimize friction for ready-to-hire prospects). Exact Hero CTA composition will be finalized during Phase 3 (`shape`).
- **Content operations:** Carlos independently adds, edits, features, reorders, hides, and deletes videos via `/admin` (Firebase Auth + Cloud Firestore) without touching code.
- **Future non-v1 plans (do not present as current offerings):** tutorials for inbound discovery; 3D modeling services.

## Capabilities and Constraints

- **Architecture:** Static HTML5, CSS3, and vanilla JavaScript ES Modules — **no frameworks, no bundlers, no Tailwind**. Vercel published root is `WebsiteIA/` (`WebsiteIA/index.html`, `WebsiteIA/css/style.css`).
- **Mobile-first redesign mandate:** CSS written mobile-first (`min-width` progression) verified at `360×800`, `390×844`, `768×1024`, and `1440×900`, while keeping desktop polished and functional. Portfolio and contact CTAs must be visible on the first mobile screen (`390×844`) without scrolling; the portrait card must not occupy the first mobile fold ahead of title + CTAs; the Discord card must appear first in the mobile contact section.
- **Bilingual EN/PT:** English is the default language, Portuguese is selectable with `localStorage` persistence via `data-i18n` attributes and `WebsiteIA/js/i18n.js`. Every new UI text requires both EN and PT keys.
- **Live data & on-demand media:** Videos load from Cloud Firestore (`WebsiteIA/js/videos.repository.js`, configured in `WebsiteIA/js/firebase.config.js`) with read-only local fallback (`WebsiteIA/js/videos.data.js`). Zero `<iframe>` embeds on initial load; videos open in an accessible 16:9 / 9:16 modal on user interaction (preserving `startSeconds` and providing safe external fallback for YouTube/Instagram/TikTok).
- **Catalog rules:** Portfolio displays 6+ horizontal videos (flexible count, no category filters, no long project descriptions; displays title, optional duration, optional tools, and optional featured state). Shorts/Reels displays a dual-track vertical carousel (no separation between Shorts and Reels; enlarges in modal on click).
- **Hero background video:** Single muted looping background showreel restricted strictly to `#apresentacao` (never `position: fixed`), optimized (`showreel.webm` + `showreel.mp4` ≤ 6 MB each + `showreel-poster.webp`), paused when out of viewport or tab hidden, falling back to static poster on `prefers-reduced-motion`, Save-Data, slow connections, or load error (fixing `<source>` error listener in `WebsiteIA/js/showreel.js`), and never delaying LCP.
- **Preserved hooks & tests:** Keep existing JS IDs/hooks (`#portfolio`, `#shorts`, `#contatos`, `#hero-showreel-host`, `#menu`, `#timeline-nav`, `#cta-ytjobs`, etc.) and keep `cd WebsiteIA && node tests/smoke-test.mjs` passing.
- **Out of scope:** `/admin` (`WebsiteIA/admin/`) must not be redesigned or visually/functionally broken by shared CSS changes. Security hardening (moving `docs/` & `tests/`, CSP/HSTS/Permissions-Policy in `vercel.json`, `.gitignore` updates) is tracked as a separate post-redesign phase.
- **Prohibited:** Contact forms, attachments, EmailJS, WhatsApp links, personal/client contact leaks, third-party analytics tracking (**explicit owner-approved exception:** Hookye outreach open-tracking script `https://usehookye.com/o.js` on the public site `WebsiteIA/index.html` only — never on `/admin`, and no cookie banners or other trackers without explicit request), or invented social proof.
- **Explicitly open/pending items:**
  - Authorized client/channel list remains empty (`AUTHORIZED_CLIENTS = []`) until formal client permissions are provided.
  - Custom domain not yet acquired (currently hosted on `carlos-malaman.vercel.app`).

## Brand Commitments

- **Name & mark:** **Carlos Malaman**; original inline-SVG **"CM"** monogram in sticker style (intertwined letters, light outline + dark shadow/outline, slight tilt, cinema/editing details such as film perforations and play triangle, legible at 32 px, used in header and favicon).
- **Color anchor:** Purple/violet remains the brand anchor tied to the "CM" logo.
- **Binding typographic commitment (from owner brief):** Heavy condensed uppercase display lettering in cream/off-white with horizontal scanline/print line texture (`background-clip: text` or SVG mask — real selectable/accessible HTML text, never rasterized) applied to "Carlos Malaman" in the hero and major section headings/statements (never on body text, small buttons, or small labels).
- **Voice & personality:** Creative first, professional and approachable second — authoritative, direct, and never generic or AI-template-looking.
- **Services advertised:** Video Editing, Motion Design, Sound Design (explicitly no 3D modeling).
- **Binding reference files (design reference only; never ship as site assets):** `briefing-redesign/01_hero_card_foto.png`, `briefing-redesign/02_hero_ctas.png`, `briefing-redesign/03_contato_discord.png`, `briefing-redesign/04_ref_textura_logo.png`.

## Evidence on Hand

- **Portrait photo:** `WebsiteIA/assets/images/profile/carlos-malaman.png`.
- **Tool icons:** `WebsiteIA/assets/images/tools/premiere-pro.png`, `after-effects.png`, `photoshop.png`.
- **Language flags:** `WebsiteIA/assets/images/flags/us.png`, `br.png`.
- **Raw showreel video (50s, ~158.8 MB):** `WebsiteIA/assets/videos/source/Compilado 1-.mp4` (ready to transcode to optimized `showreel.webm`, `showreel.mp4`, and `showreel-poster.webp`).
- **Real video catalog:** 6 horizontal YouTube edits (`Terraria`, `Playstation 2`, `Undertale`, `Invencível`, `Fiona & Cake` @ 199s, `Roguelike` @ 337s) and 4 vertical Shorts (`Nintendo`, `Undertale`, `Terraria`, `Playstation 2`) live in Firestore and mirrored in `WebsiteIA/js/videos.data.js`.
- **Verified contact & profile channels:**
  - Discord (primary, permanent direct profile): `https://discord.com/users/339684592829202443`
  - YTJobs profile: `https://ytjobs.co/talent/profile/460813`
  - Email: `malamancontato@gmail.com`
  - X/Twitter: `https://x.com/MalamanOficial`
- **Absences — do not fabricate:** No authorized client logos or channel names, no client testimonials, no subscriber/view/project counters, no verification badges.

## Product Principles

1. **Work and action first:** A visitor arriving from outreach must see who Carlos is, reach the portfolio, and be able to message him on Discord on the very first mobile screen without scrolling past decorative blocks.
2. **Authority without fabrication:** Credibility comes from the real edits, clear niche focus, and bespoke craft — never from invented metrics, fake client logos, or placeholder testimonials.
3. **Mobile-first ergonomics, desktop showcase:** Design layout decisions from 360–390 px upward (≥ 44×44 px touch targets, zero horizontal overflow, safe areas) while delivering a commanding desktop showcase.
4. **Performance and reliability as craft:** On-demand video embeds, lightweight hero video bounded strictly to the hero with automatic pause/fallback, and mobile targets of LCP < 2.5 s and CLS < 0.1.
5. **Editor autonomy preserved:** Public visual evolution never breaks `/admin`, Firestore sync, EN/PT parity, or existing JS hooks.

## Accessibility & Inclusion

- **Contrast:** WCAG AA minimum across all text and controls, explicitly including hero typography layered over the background showreel video.
- **Touch & viewports:** Minimum interactive target size ≥ 44×44 px; zero horizontal scroll at `360×800`, `390×844`, `768×1024`, and `1440×900`; honor `env(safe-area-inset-*)` on iOS.
- **Keyboard & assistive tech:** Full keyboard operability, visible focus indicators, accessible dialog modal (`Escape`, focus trap, `inert` background, focus restoration), non-focusable decorative carousel clones (`aria-hidden="true"`, `tabindex="-1"`), carousel pause/resume control, and synchronized EN/PT `lang`, `document.title`, and `aria-label` attributes.
- **Motion & data preferences:** Respect `prefers-reduced-motion: reduce`, `navigator.connection.saveData`, and slow connections (2G) by falling back to static showreel poster and paused motion.
