# Design spec: "The Filing"

Written by A3 Design on 2026-11-29. Sources: BUILD_PROMPT.md §2, §5, §6, §9; PATTERNS.md (approved); DECISIONS.md (overrides both). Tokens live in `/styles/tokens.css`. Every value below names a token where one exists. If this file and DECISIONS.md disagree, DECISIONS.md wins.

## 1. Principles

1. **The page is a filing.** It reads like a technical patent document: numbered sheets, figure frames, numbered claims, a prosecution history. Labels say "FIG. 1", "Sheet 3 of 9", "What is claimed is:". The genre carries the personality, so the decoration stays minimal.
2. **Structure from PATTERNS, identity from §6.** Widths, gutters, section rhythm, grids and features come from the reference measurements in PATTERNS.md. Colour, type, logo, buttons and every signature visual come from §6. When a pattern is marked REJECT, it does not appear in any form.
3. **Asymmetric by default.** Two-column layouts use unequal fractions (2fr / 1fr, 1.55fr / 1fr, 1.15fr / 1fr, 1.1fr / 1.9fr / 1fr). Nothing is centred except dialogs. Text is left aligned.
4. **Flat and square.** `--radius: 0` everywhere. No shadows, no blur, no gradients. The only gradient in the codebase is the drafting grid, and it draws lines, not shading.
5. **Evidence over adjectives.** Every visual claim links to where it is proven. FIG. 1 bars, claims and skills all link to sections.
6. **Complete without JS.** Every state described here exists in the static HTML. JS adds motion, the palette, Ask and personalisation. Hidden-until-animated states only apply under `html.js`.
7. **Light only.** `color-scheme: light`. There is no dark theme and no theme toggle.

## 2. Grid and breakpoints

Mobile first, `min-width` queries at **640 / 900 / 1100 px** only.

| Token | < 900px | ≥ 900px |
|---|---|---|
| `--maxw` | 1120px | 1120px |
| `--gutter` | 20px | 40px (content width 1040px) |
| `--section-pad` (top and bottom of each band) | 80px | 104px |
| `--col-gap` | stacks | 40px |

- Wrapper: `.wrap { max-width: var(--maxw); margin-inline: auto; padding-inline: var(--gutter); }`.
- Every section is a full-bleed band (`background` on the `<section>`), with a `.wrap` inside.
- `html { overflow-x: clip; }` and `min-width: 0` on every grid child. No horizontal scroll at 360px.

What changes at each breakpoint:

| Breakpoint | Changes |
|---|---|
| base (360–639) | Single column everywhere. Project `dl` stacks term above value. Timeline: date and kind share row 1, entry below. FIG. 1 narrow SVG. Nav: logo, Resume, Menu. |
| ≥ 640 | Project `dl` becomes 2 columns (`--dt-col` + 1fr). Timeline becomes 3 columns. Skills rows become 2 columns (name spans full row; tools and "Used in" side by side). Correspondence links `dl` gets a 7rem term column. |
| ≥ 900 | Gutters 40, section padding 104. Hero 2fr / 1fr. Featured project 1.55fr / 1fr. Project cards 2-up. Skills 1.1fr / 1.9fr / 1fr. §7 three columns. Correspondence 1.15fr / 1fr. FIG. 1 wide SVG. Experience 1.6fr / 1fr. |
| ≥ 1100 | Full nav links appear, menu button hides. Margin notes move into the margin rail. |

Band order (explicit class per section; do not rely on `nth-child`, because §7 is sometimes hidden):

| Section | Band | Sheet label |
|---|---|---|
| §0 Hero | `--paper` + drafting grid | Sheet 1 of 9 |
| §1 FIG. 1 | `--sheet` | Sheet 2 of 9 |
| §2 Description of the work | `--paper` | Sheet 3 of 9 |
| §3 Experience | `--sheet` | Sheet 4 of 9 |
| §4 Claims | `--paper` | Sheet 5 of 9 |
| §5 Materials and methods | `--sheet` | Sheet 6 of 9 |
| §6 Prosecution history | `--paper` | Sheet 7 of 9 |
| §7 First 90 days (only with `?for=`) | `--sheet` | Supplementary sheet |
| §8 Ask the filing | `--paper` | Sheet 8 of 9 |
| §9 Correspondence | `--sheet` | Sheet 9 of 9 |
| Footer | `--paper` | none |

§7 is labelled "Supplementary sheet" so the count stays 9 with or without personalisation, and the static HTML never has to change its numbers. When §7 is hidden, §6 and §8 are both paper; the 1.5px ink sheet-head rule separates them.

Figures use their own drawing-sheet count, as real filings do: "Drawing 1 of 4" to "Drawing 4 of 4". FIG. 1 waterfall, FIG. 2 claim workflow, FIG. 3 internship FRD scope, FIG. 4 registered design.

## 3. Type roles

Families: display `--font-display` (Source Serif 4), body `--font-body` (IBM Plex Sans), mono `--font-mono` (JetBrains Mono), hand `--font-hand` (Kalam). No italics are loaded; do not use `font-style: italic`. Running text never goes below `--step--1` (14.4px).

| Element | Family | Size | Weight | Line height | Other |
|---|---|---|---|---|---|
| Kicker ("§ 4 — Claims") | mono | `--step--1` | 500 | `--lh-snug` | uppercase via CSS, `--ls-kicker`, `--cobalt` |
| H1 (hero) | display | `--text-h1` | 700 | `--lh-display` | `--ls-display`, max `--measure-h1`, `font-optical-sizing: auto`, `--ink` |
| H2 (section) | display | `--text-h2` | 600 | `--lh-head` | `--ls-head`, sentence case, no underline, `--ink` |
| H3 (featured project) | display | `--step-3` | 600 | `--lh-head` | `--ls-head` |
| H3 (cards, timeline breakout, dialogs) | display | `--step-2` | 600 | `--lh-head` | |
| H3 (§7 columns, Ask answer title) | display | `--step-1` | 600 | `--lh-head` | |
| Lede (hero, 2 lines) | body | `--step-1` | 400 | `--lh-snug` | `--ink-2`, max `--measure-lede` |
| Section intro | body | `--step-0` | 400 | `--lh-body` | `--ink-2`, max `--measure`, one sentence ≤22 words |
| Body | body | `--step-0` | 400 | `--lh-body` | `--ink`, max `--measure` |
| Dense dd (project dl, contact links) | body | `--step-ui` | 400 | 1.55 | `--ink` |
| dt labels | mono | `--step--1` | 500 | `--lh-snug` | uppercase, `--ls-mono-caps`, `--muted` |
| Figure captions | mono | `--step--1` | 400 | `--lh-snug` | `--ink-2`; "FIG. 1" prefix in 500 `--ink` |
| Sheet labels ("Sheet 3 of 9") | mono | `--step--1` | 400 | `--lh-snug` | `--muted`, `font-variant-numeric: tabular-nums` |
| Reference numerals (10, 12, 14) | mono | `--step--1` | 500 | 1 | `--cobalt` |
| Margin notes | hand | `--step-1` | 400 | `--lh-hand` | `--pencil`, `rotate(-1.5deg)` |
| Nav links | body | `--step-ui` | 400 | 1 | `--ink`; active link 600 |
| Buttons | body | `--step-ui` | 600 | 1.2 | `--ink` or `--paper` (see §4.2) |
| kbd ("Ctrl K") | mono | `--step--2` | 500 | 1 | 1px `--rule` border, padding 1px 6px, always paired with readable text |
| Status line (hero) | mono | `--step--1` | 500 | `--lh-snug` | `--ink-2`, not uppercase |
| Footer text | body | `--step--1` | 400 | `--lh-snug` | `--ink-2` |

Numbers in tables, dates and sheet labels use `font-variant-numeric: tabular-nums lining-nums`.

## 4. Components

All selectors are suggestions for CSS Modules; the values are binding.

### 4.1 Nav

- `<header class="nav">`: `position: sticky; top: 0; z-index: var(--z-nav); height: var(--nav-h); background: var(--paper); border-bottom: var(--bw-rule) solid var(--rule);`. Solid paper. No `backdrop-filter`, no transparency, no shadow on scroll.
- Inner `.wrap`: `display: flex; align-items: center; justify-content: space-between; gap: var(--space-5); height: 100%`.
- Logo: `<a href="#top" aria-label="Niranjan P N, back to top"><img src="/brand/nav-logo.svg" height="30" width="111" alt=""></a>`. Height `--logo-h` (30px). Never recoloured, outlined or filtered.
- Links at ≥1100px: Work, Experience, Claims, Record, Contact. `display: inline-flex; align-items: center; min-height: var(--tap-min); padding-inline: var(--space-2); text-decoration: none; color: var(--ink);`. Gap between links `--space-4`.
- Hover (not active): `text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px;`. No transition.
- Active link (`aria-current="location"`, set by IntersectionObserver with `rootMargin: '-45% 0px -50% 0px'`): `font-weight: 600; text-decoration: underline; text-decoration-color: var(--cobalt); text-decoration-thickness: var(--bw-accent); text-underline-offset: 6px;`. Static. It does not slide between links.
- Actions at ≥1100px, right side: "Search" button with `<kbd>Ctrl K</kbd>` (⌘ K on Mac, set by JS), "30-sec summary", "Resume". All three use the small secondary button (§4.2), `min-height: var(--tap-min)`, `padding: 0 var(--space-4)`. Without JS, Search is `<a href="#contents">` per PATTERNS 8 and the summary is `<a href="#summary">`.
- Progress rule: `<span class="progress" aria-hidden="true">`: `position: absolute; left: 0; right: 0; bottom: -1px; height: var(--progress-h); background: var(--ink); transform: scaleX(var(--p, 0)); transform-origin: left;`. JS sets `--p` (0–1) in a passive scroll listener via `requestAnimationFrame`. No transition. Without JS it stays at 0 (invisible).
- Below 1100px: logo, Resume (small secondary button), and a Menu control. At 360px this fits: 111 + about 92 + about 84 + 2 × 12 gap is under 320px.
- Mobile menu: `<details class="menu">` with `<summary>` styled as a small secondary button reading "Menu" (44 × 44 minimum; `list-style: none`, hide the marker). Opens without JS. The panel: `position: absolute; top: var(--nav-h); left: 0; right: 0; z-index: var(--z-menu); background: var(--paper); border-bottom: var(--bw-ink) solid var(--ink);`. Inside `.wrap`, links stack as rows `min-height: 48px; border-bottom: 1px solid var(--rule);`, then Search and 30-sec summary as full-width secondary buttons. JS adds: close on Escape (focus returns to summary), close on link click, close on outside click. No open animation.

### 4.2 Buttons

One base class with two variants. Square, no shadow, no lift, no rotation.

```css
.btn {
  position: relative; isolation: isolate; overflow: hidden;
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  min-height: var(--tap-min); padding: 0 var(--space-5);
  border: var(--bw-ink) solid var(--ink); border-radius: var(--radius);
  background: transparent; color: var(--ink);
  font: var(--fw-semibold) var(--step-ui)/1.2 var(--font-body);
  text-decoration: none; cursor: pointer;
  transition: color var(--dur-base) var(--ease-out);
}
.btn::before {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: var(--ink);
  transform: scaleX(0); transform-origin: left center;
  transition: transform var(--dur-base) var(--ease-out);
}
.btn:hover::before, .btn:focus-visible::before { transform: scaleX(1); }
.btn:hover, .btn:focus-visible { color: var(--paper); }

/* Primary: ink fill, paper text. The fill that slides in is cobalt,
   so the paper text is legible at every frame (16.0:1 on ink, 7.0:1 on cobalt). */
.btn--primary { background: var(--ink); color: var(--paper); }
.btn--primary::before { background: var(--cobalt); }
.btn--primary:hover, .btn--primary:focus-visible { color: var(--paper); }

.btn--lg { min-height: 52px; padding: 0 var(--space-6); }
.btn--sm { padding: 0 var(--space-4); }
.btn:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }
.btn:active::before { transform: scaleX(1); transition-duration: 0ms; }
```

- Secondary (default) on any band: ink border, ink text, transparent background so the band shows through. Hover: ink slides in from the left, text becomes paper (16.0:1).
- Primary: hover keeps paper text; cobalt slides over the ink from the left; border stays ink. The text never sits on a colour it fails against, mid-slide included.
- `--pencil` never appears on a button, in any state.
- Reduced motion: the token override makes the fill change instant.
- Icons inside buttons are text glyphs or inline SVG at 1em with `stroke: currentColor`. No emoji.

### 4.3 Cards

```css
.card { background: var(--card); border: var(--bw-rule) solid var(--rule); border-radius: 0; }
.card__strip {
  display: flex; justify-content: space-between; gap: var(--space-3); flex-wrap: wrap;
  padding: var(--space-2) var(--space-4);
  border-bottom: var(--bw-rule) solid var(--rule);
  font: var(--fw-medium) var(--step--1)/var(--lh-snug) var(--font-mono);
  text-transform: uppercase; letter-spacing: var(--ls-mono-caps); color: var(--muted);
}
.card__body { padding: var(--space-6); }            /* 32px at ≥900 */
```

- Strip content is factual metadata, for example left "Project 01 · 2026", right "Solo build" or "Team · finalist". Nothing decorative.
- No hover effect on cards. Links inside cards carry the interaction.

### 4.4 Section header and sheet head

Each section opens with one header block. The sheet head row holds the kicker and the sheet label, so neither repeats.

```html
<header class="sec-head">
  <div class="sheet-head">
    <p class="kicker">§ 4 — Claims</p>
    <p class="sheet-no">Sheet 5 of 9</p>
  </div>
  <h2 id="claims-h">What is claimed</h2>
  <p class="sec-intro">…</p>
</header>
```

```css
.sec-head { max-width: var(--sec-head-maxw); margin-bottom: var(--sec-head-gap); }
.sheet-head {
  display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-4);
  border-top: var(--bw-ink) solid var(--ink); padding-top: var(--space-3);
}
.kicker { font: var(--fw-medium) var(--step--1)/var(--lh-snug) var(--font-mono); text-transform: uppercase; letter-spacing: var(--ls-kicker); color: var(--cobalt); }
.sheet-no { font: var(--fw-regular) var(--step--1)/var(--lh-snug) var(--font-mono); color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.sec-head h2 { margin-top: var(--space-5); }
.sec-intro { margin-top: var(--space-4); color: var(--ink-2); max-width: var(--measure); }
```

- The 1.5px rule must span the full wrap, not just 760px: place `.sheet-head` as a sibling before `.sec-head` (full wrap width) and keep `.sec-head` (max 760px) for the H2 and intro. The markup above shows the grouping, not the nesting.
- The kicker uses one em dash and nothing else: no counter, no leading rule line, no number badge.
- H2 has no underline, no italic word swap, no highlighted word.

### 4.5 Figure frame

```html
<figure class="fig" aria-labelledby="fig1-cap">
  <div class="fig__head"><span>FIG. 1</span><span>Drawing 1 of 4</span></div>
  <div class="fig__draw">…svg or img…</div>
  <figcaption id="fig1-cap"><b>FIG. 1 — Why shortlist Niranjan?</b> Illustrative, not a trained model. Every bar links to its evidence.</figcaption>
</figure>
```

```css
.fig { border: var(--bw-rule) solid var(--ink); background: var(--card); margin: 0; }
.fig__head {
  display: flex; justify-content: space-between; padding: var(--space-2) var(--space-4);
  border-bottom: var(--bw-rule) solid var(--rule);
  font: var(--fw-regular) var(--step--1)/var(--lh-snug) var(--font-mono); color: var(--muted);
}
.fig__head span:first-child { color: var(--ink); font-weight: var(--fw-medium); }
.fig__draw {
  padding: var(--space-4);                       /* 24px at ≥900 */
  background-color: var(--card);
  background-image: var(--drafting-grid);
  background-size: var(--grid-size) var(--grid-size);
  background-position: -1px -1px;
}
.fig figcaption {
  padding: var(--space-3) var(--space-4); border-top: var(--bw-rule) solid var(--rule);
  font: var(--fw-regular) var(--step--1)/var(--lh-snug) var(--font-mono); color: var(--ink-2);
}
.fig figcaption b { font-weight: var(--fw-medium); color: var(--ink); display: block; }
```

- Thin border is 1px ink, which separates drawings (ink frame) from cards (rule frame).
- The drafting grid appears only here and on the hero band.
- Images inside use `display: block; width: 100%; height: auto;` with explicit `width` and `height` attributes.

### 4.6 Reference numerals with leader lines

Used in exactly 3 places:

1. **FIG. 1, SHAP waterfall:** 10 = the "Average fresher" base value, 12 = the negative CGPA bar, 14 = the "Shortlist" output.
2. **FIG. 2, Aegis claim workflow (§2 featured entry):** 20 = a workflow stage (one of 9), 22 = the audit entry written at each transition, 24 = the 0–100 fraud-risk score, 26 = the SHAP explanation.
3. **FIG. 3, internship FRD scope (§3 Experience, narrow column):** 30 = 22 profile attributes, 32 = 11 feature areas, 34 = full CRUD.

FIG. 4 (registered design render) gets no numerals, because labelling parts of the chair would add facts that FACTS.md does not have.

- Numeral: SVG `<text>` in `--font-mono` 500, `--cobalt`, rendered size equal to `--step--1`.
- Leader line: one SVG `<path>`, `fill: none; stroke: var(--ink); stroke-width: 1; vector-effect: non-scaling-stroke;`, a single quadratic curve, no arrowhead, ending 4px short of the target.
- Draw-in (JS only): `stroke-dasharray: var(--len); stroke-dashoffset: var(--len)` to 0 over `--dur-slow` with `--ease-out`, once, on first intersection. Without JS or with reduced motion, lines are drawn.
- Numerals in the SVG are `aria-hidden="true"`. Under each figure, a key `dl` (mono `--step--1`, `grid-template-columns: 3rem 1fr`) repeats each numeral with its meaning, so the figure is fully readable as text.

### 4.7 Margin notes

- Element: `<aside class="note">` (or `<p class="note">` inside the flow). Kalam 400, `--step-1`, `--lh-hand`, `color: var(--pencil)`, `transform: rotate(-1.5deg)`, `transform-origin: left top`, `max-width: 24ch`. No arrow drawings, no underline, no animation.
- Maximum 1 per section and 2 on the whole page (§9 asks for 1–2). Candidates already true and in use: "that's what SHAP is for" (hero) and "yes, it's a little biased" (FIG. 1). The content agent owns the wording; each note must be specific and true.
- Placement at ≥1100px: the section that holds a note gets a margin rail, `grid-template-columns: minmax(0, 1fr) 200px; column-gap: var(--space-9);`. The note sits in the rail, aligned with the element it annotates (`grid-row` matching, `align-self: start`, `padding-top: var(--space-2)`). It never overlaps text or a figure.
- Below 1100px: the note is inline, `position: static`, directly after the element it annotates, `margin-top: var(--space-3)`, still rotated −1.5°. It must not cause horizontal scroll at 360px (rotation of a 24ch block is safe; check with the S6 script).
- Pencil appears nowhere else on the site.

### 4.8 FIG. 1, the SHAP waterfall (signature)

**Data (single source array used by both layouts):**

| Row | Label | Kind | Width units (wide) | Evidence href (suggested) |
|---|---|---|---|---|
| 10 | Average fresher | base | marker at x = 440 | none |
| a | Ships full-stack end to end | + | 120 | `#work-aegis` |
| b | Explainable ML in real code | + | 104 | `#work-aegis` |
| c | Tested backend (75 tests) | + | 80 | `#work-aegis` |
| d | Hackathon finalist | + | 64 | `#history-cognizant` |
| e | Industry internship | + | 56 | `#experience` |
| 12 | CGPA 7.15 | − | 28 | `#history-education` |
| 14 | Shortlist | output | marker at end (x = 836) | none |

Widths are qualitative and only set the order and rough size. No values are printed anywhere: no axis numbers, no "+0.31" labels, no tooltips with numbers.

**Wide layout (≥900px), `svg.fig1--wide`, `viewBox="0 0 960 504"`:**
- Label column x 0–380, labels right-aligned at x = 368 (`text-anchor: end`), body font, 18 units, `--ink`.
- Bar area x 400–920. Baseline: vertical 1px dashed `--ink-2` line at x = 440 from the first row to the axis (`stroke-dasharray: 4 4`).
- Rows: 8 rows, 56 units tall from y = 16. Bars are 28 units tall, vertically centred in their row.
- Cumulative x: 440 → 560 → 664 → 744 → 808 → 864, then the negative bar runs right to left 864 → 836.
- Positive bars: `fill: var(--cobalt)`. The negative bar: `fill: var(--card); stroke: var(--ink); stroke-width: 1.5`, with a 45° hatch `<pattern>` (1px `--ink` lines every 6 units). Colour is never the only signal: the negative bar is hatched, points left, and its label starts with "−" in the accessible name ("CGPA 7.15, counts against").
- Connectors: 1px `--ink` vertical dashed line from each bar's end to the next row's start.
- Base row (10): label "Average fresher" plus a 2px `--ink` tick at x = 440. Output row (14): label "Shortlist" in display 600, and a 2px `--ink` vertical marker at x = 836 with a 1px `--ink` line from 440 to 836 under it.
- Axis: 1px `--ink` line at the bottom, x 400–920. End words only, mono 14 units `--muted`: "less likely" at the left, "more likely" at the right. No ticks, no numbers.
- Numerals 10, 12, 14 with leader lines per §4.6, placed in the free space right of the bars (x 870–940).

**Narrow layout (< 900px), `svg.fig1--narrow`, `viewBox="0 0 320 728"`, `max-width: 560px`:**
- Each row is 80 units: label on top (body font, 16 units, left-aligned at x = 16), bar 24 units tall beneath it.
- Bar area x 16–304, baseline x = 40, widths halved (60, 52, 40, 32, 28, −14): 40 → 100 → 152 → 192 → 224 → 252 → 238.
- At 360px the drawing area is 296px wide (320 content minus 2 × 12 padding), so 16 units render at about 14.8px and each row's link target is about 74px tall.
- Numerals sit at x 270–304 beside rows 10, 12 and 14.
- Toggle: `.fig1--wide { display: none } @media (min-width: 900px) { .fig1--wide { display: block } .fig1--narrow { display: none } }`. `display: none` takes the hidden copy's links out of the tab order and the accessibility tree.

**Links and accessibility:**
- The outer `<svg role="group" aria-labelledby="fig1-cap">`. Each contributing row (a–e and 12) is an `<a href="#…">` wrapping a transparent full-row hit `<rect class="hit">` (full width, full row height), the label text and the bar.
- Accessible name per link via `aria-label`, for example "Ships full-stack end to end. See the evidence in Aegis ClaimAssist."
- Focus: `a:focus-visible .hit { stroke: var(--cobalt); stroke-width: 3; }` (SVG outlines are unreliable). Hover: `a:hover text { text-decoration: underline; }` and the bar gets `stroke: var(--ink); stroke-width: 1.5`. No colour change on hover.
- Row height gives ≥44px targets at both layouts (56 units × 0.8 scale = 44.8px at 900px).
- Click scrolls to the evidence with the browser's own anchor jump (`scroll-behavior: smooth` on `html`, `auto` under reduced motion). The target section gets `:target` styling: a 3px `--cobalt` left border on the evidence block for orientation, no flash animation.
- Below the figure, a key `dl` lists the numerals (§4.6).

**Draw-in (JS only, <8 KB):**
- The island adds `.will-draw` only if the figure's top is below the viewport at hydration, so a visible figure never blinks.
- `.will-draw .bar { transform: scaleX(0); }` with `transform-box: fill-box; transform-origin: left center` for positive bars and `right center` for the negative bar.
- On first intersection (`threshold: 0.3`): remove `.will-draw`; each bar transitions `transform var(--dur-slow) var(--ease-out)`, delay `calc(var(--i) * var(--stagger))`. Total under 800ms. Connectors and the output marker fade in with `--dur-fast` after the last bar. Leader lines draw per §4.6.
- Without JS, or with reduced motion: the figure renders complete and static. The SVG is server-rendered in full.

**Caption:** exactly "Illustrative, not a trained model. Every bar links to its evidence." under the title "FIG. 1 — Why shortlist Niranjan?".

**Placement in §1:** the figure frame spans the full wrap width. The margin note "yes, it's a little biased" (if kept) goes in the rail at ≥1100px beside the negative bar row, inline under the caption below 1100px.

### 4.9 Hero (§0)

- Band: `--paper` with the drafting grid. Padding: top `--space-9` (40px), `--space-11` (56px) at ≥900; bottom `--section-pad`.
- Sheet head row at the top: status line on the left, "Sheet 1 of 9" on the right, 1.5px ink rule above.
- Grid at ≥900: `grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); column-gap: var(--col-gap); align-items: end;`.
- Left column, in order: H1 (the positioning line, max 16ch, `margin-top: var(--space-8)`), lede (2 lines, `margin-top: var(--space-6)`), CTAs (`margin-top: var(--space-8)`, gap `--space-3`): "View work" `.btn--primary.btn--lg`, "Resume" `.btn--lg`. Then the summary link (`margin-top: var(--space-5)`): "Read the 30-sec summary · or press <kbd>Ctrl K</kbd>", body `--step-ui`, cobalt underline.
- Right column: the INID bibliographic `dl`. Rows `grid-template-columns: 3.25rem 1fr; gap: var(--space-1) var(--space-3); padding-block: var(--space-3); border-top: 1px solid var(--rule);`. Code "(72)" in mono 500 `--cobalt`; the label in mono uppercase `--step--1` `--muted`; the value in body `--step-ui` `--ink`. Codes: (72) Applicant, (54) Roles, (45) Available from, (73) Location. No card, no stats, no CGPA.
- "Prepared for" banner (personalised only): a mono `--step--1` line directly under the nav, `--paper`, 1px `--rule` bottom border, unrotated: "Prepared for: <Company> · Role: <Role>". Hidden in static HTML.

### 4.10 Project entries (§2)

- Featured (Aegis ClaimAssist): a `.card` spanning the full wrap. Body at ≥900: `grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: var(--col-gap);`. Left: H3 (`--step-3`), one-line summary, then the `dl`. Right: FIG. 2 figure frame (claim workflow, numerals 20–26), a screenshot when one exists.
- Below: MedEquip and AI Automation Agent, `display: grid; grid-template-columns: 1fr 1fr; gap: var(--card-gap); margin-top: var(--card-gap);` at ≥900, 1 column below. H3 `--step-2`.
- The `dl` (all entries):

```css
.pbr > div { display: grid; gap: var(--space-1); padding-block: var(--space-3); border-top: 1px solid var(--rule); }
@media (min-width: 640px) { .pbr > div { grid-template-columns: var(--dt-col) minmax(0, 1fr); gap: var(--space-6); } }
.pbr dt { font: var(--fw-medium) var(--step--1)/var(--lh-snug) var(--font-mono); text-transform: uppercase; letter-spacing: var(--ls-mono-caps); color: var(--muted); padding-top: 2px; }
.pbr dd { font-size: var(--step-ui); line-height: 1.55; margin: 0; }
```

- Field order: Problem / What I built / My role / Result / Stack / Links / What I'd do differently. Omit TODO fields with a `MISSING FACT` comment. All fields always visible; no accordion.
- Stack: a middot-separated plain list. No chips, no logos.
- Links: plain text links ("GitHub: niranjananitha/Claim-Processing"), `--cobalt`, underline, `min-height: var(--tap-min)` via `display: inline-flex; align-items: center`.

### 4.11 Experience (§3)

- At ≥900: `grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--space-8);`.
- Wide column: one `.card`. Strip: "May 2026 · 1 month · Coimbatore". H3 `--step-2` "Full Stack Intern, Aroganam Technologies". Body list of what was built.
- Narrow column: FIG. 3 figure frame, internship FRD scope (numerals 30–34).

### 4.12 Claims (§4)

```css
.claims-lead { color: var(--ink-2); margin-bottom: var(--space-3); }       /* "What is claimed is:" */
.claims { list-style: none; counter-reset: claim; max-width: 900px; border-top: var(--bw-ink) solid var(--ink); }
.claims li { counter-increment: claim; display: grid; grid-template-columns: 3rem minmax(0, 1fr); gap: var(--space-4); padding-block: var(--space-5); border-bottom: 1px solid var(--rule); }
.claims li::before { content: counter(claim) "."; font: var(--fw-medium) var(--step-1)/1.3 var(--font-mono); color: var(--cobalt); }
.claims .evidence { display: inline-flex; align-items: center; min-height: var(--tap-min); font: var(--fw-regular) var(--step--1) var(--font-mono); color: var(--cobalt); }
```

- Claim text in body `--step-0`. Dependent claims ("The applicant of claim 1, wherein…") get `padding-left: var(--space-6)` on the text column.
- Each claim ends with an evidence link: "Evidence: §2 Aegis ClaimAssist".

### 4.13 Materials and methods (§5)

```css
.skill { display: grid; gap: var(--space-3); padding: var(--space-7) 0 var(--space-8); border-top: 1px solid var(--rule); }
@media (min-width: 640px) { .skill { grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr); column-gap: var(--space-8); } .skill h3 { grid-column: 1 / -1; } }
@media (min-width: 900px) { .skill { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.9fr) minmax(0, 1fr); column-gap: 36px; } .skill h3 { grid-column: auto; } }
```

- Group name: display 600, `--step-2`, upright (never italic).
- Tools: plain middot list, body `--step-0`.
- "Used in →": mono `--step--1` `--muted` label, then project links in `--cobalt`, each 44px tall.
- No chips, keycaps, bars, percentages, dots or star ratings.

### 4.14 Prosecution history (§6)

```css
.history { list-style: none; border-top: var(--bw-ink) solid var(--ink); }
.history li { display: grid; grid-template-columns: 1fr auto; gap: var(--space-1) var(--space-6); padding-block: var(--space-4); border-bottom: 1px solid var(--rule); align-items: baseline; }
@media (min-width: 640px) { .history li { grid-template-columns: 7.5rem 8rem minmax(0, 1fr); } }
.h-date { font: var(--fw-regular) var(--step--1) var(--font-mono); color: var(--ink-2); font-variant-numeric: tabular-nums; }
.h-kind { font: var(--fw-medium) var(--step--1) var(--font-mono); text-transform: uppercase; letter-spacing: var(--ls-mono-caps); color: var(--muted); }
.h-entry strong { font-weight: var(--fw-semibold); }
.h-entry span { color: var(--ink-2); }
```

- Below 640: date (left) and kind (right) on row 1, entry on row 2 spanning both columns.
- Kinds: Education, Internship, Hackathon, Design, Certification, Course. The AWS item's kind is "Course".
- Registered design entry (Aug 2024): the text row is normal, then FIG. 4 breaks out on its own grid row: `grid-column: 2 / -1` at ≥640 (`1 / -1` below), `margin-top: var(--space-4)`, max-width 760px. Figure frame per §4.5 with the image `width="1280" height="675"`, real alt text, `loading="lazy"`. Caption: "FIG. 4 — Registered design: baby chair with integrated airbag." plus only FACTS.md content (Govt. of India, Aug 2024). Never the word "patent".
- No hover backgrounds on rows.

### 4.15 First 90 days (§7)

- Rendered in static HTML with `hidden`; revealed only when `?for=` is present.
- Static ruled timeline: a 1px `--ink` rule across the top of the 3 columns, with mono `--step--1` `--cobalt` labels "Day 1", "Day 30", "Day 60", "Day 90" at the column edges. No marker that moves.
- At ≥900: `grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-6);`. Each column: `border-top: var(--bw-ink) solid var(--ink); padding-top: var(--space-4);`, mono cobalt range "Days 1–30", H3 `--step-1`, a list of up to 3 items.
- Below 900: one column; a 1px `--ink` vertical rule on the left with `padding-left: var(--space-5)`.
- Static. No animation.

### 4.16 Ask the filing (§8)

- Container `max-width: 860px`.
- Form: visible label (mono `--step--1` `--muted`): "Ask a question about this filing". Row: input + primary button "Ask", `display: flex; gap: var(--space-2)`; wraps below 640.
- Input: `min-height: 52px; padding: 0 var(--space-4); border: var(--bw-ink) solid var(--ink); border-radius: 0; background: var(--card); font: var(--fw-regular) var(--step-0) var(--font-body); color: var(--ink);`. Placeholder `--muted` (6.6:1 on card). Focus: `outline: var(--focus-ring); outline-offset: var(--focus-offset);`.
- Chips (6 suggested questions): `.btn.btn--sm`, `font-weight: 400`, wrap with gap `--space-2`. Rendered only under `html.js`.
- Answer: a `.card` inside `aria-live="polite"`. Strip: "Answer · note: <title>". Body text `--step-0`, rendered instantly (no streaming). Meta line mono `--step--1` `--muted`: "Ranked 48 notes in 0.1 ms · best match …". "Evidence" list of section links. "Related:" secondary button when applicable.
- Below the threshold: "That's below my confidence bar." plus a secondary button "Ask me by email" (prefilled mailto).
- No JS: the form is `action="mailto:…"` with the question as the body, so it still sends.

### 4.17 Command palette (native `<dialog>`)

```css
.palette { width: min(640px, 100vw - 24px); max-height: min(560px, 76vh); margin: 12vh auto auto; padding: 0;
  border: var(--bw-ink) solid var(--ink); border-radius: 0; background: var(--card); color: var(--ink); }
.palette::backdrop { background: var(--backdrop); }
.palette input { width: 100%; min-height: 56px; padding: 0 var(--space-4); border: 0; border-bottom: 1px solid var(--rule); background: transparent; font: var(--step-0) var(--font-body); }
.palette [role="option"] { display: grid; grid-template-columns: 2rem minmax(0, 1fr) auto; align-items: center; min-height: 46px; padding: 0 var(--space-4); border-left: 3px solid transparent; }
.palette [role="option"][aria-selected="true"] { background: var(--sheet); border-left-color: var(--cobalt); }
.palette .group { font: var(--fw-medium) var(--step--1) var(--font-mono); text-transform: uppercase; letter-spacing: var(--ls-mono-caps); color: var(--muted); padding: var(--space-3) var(--space-4) var(--space-1); }
.palette .keys { font: var(--step--1) var(--font-mono); color: var(--muted); border-top: 1px solid var(--rule); padding: var(--space-2) var(--space-4); }
@media (pointer: coarse) { .palette .keys { display: none; } }
```

- The input needs a focus indicator even without a border: the input row gets `outline: var(--focus-ring); outline-offset: -3px` on `:focus-visible`.
- Row glyphs are text: "§" for sections, "↗" for external links, "@" for email, "?" for an answer row. Muted mono. No emoji, no icon set.
- Sections are labelled with § numbers ("§ 4 Claims"). ARIA per PATTERNS 8 (combobox, listbox, `aria-activedescendant`).
- Entry: opacity 0 → 1 and `translateY(var(--reveal-y))` → 0 over `--dur-fast`. Closes on Escape and backdrop click. Focus returns to the trigger.

### 4.18 Summary dialog (native `<dialog>`)

- `width: min(560px, 100vw - 28px); padding: var(--space-7);` (20px below 640), `border: var(--bw-ink) solid var(--ink); border-radius: 0; background: var(--card);`, same backdrop.
- Top row: kicker "30-second summary" (mono cobalt) on the left, a 44 × 44 close button on the right inside `<form method="dialog">` (text "Close", or "×" with `aria-label="Close"`).
- H2 `--step-3`. Up to 5 bullets, each a row with a 1px `--rule` top border, `padding-block: var(--space-3)`. Then buttons: Resume (primary), View work (secondary).
- Same entry motion as the palette. Backdrop click closes.
- No-JS fallback: the same 5 bullets render statically as an "Abstract" card with `id="summary"` at the top of §9 Correspondence, and the nav and hero links point to `#summary`.

### 4.19 Correspondence (§9)

- Band `--sheet`. At ≥900: `grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: var(--space-11);`.
- Left column: the Abstract card (`#summary`), then the email as a visible `mailto:` link in display 600 `--step-3`, `--ink`, underline `--cobalt` 1px offset 0.15em, `overflow-wrap: anywhere`. Then a row: "Copy email" secondary button (JS only, hidden without JS) and a small "Open in Gmail" text link (plain `<a>` to the Gmail compose URL, DECISIONS #7). Then a links `dl` (GitHub, LinkedIn, LeetCode, Resume): `grid-template-columns: 7rem 1fr` at ≥640, mono `--step--1` `--muted` terms, `--step-ui` values, rows separated by 1px `--rule`, each link 44px tall.
- Right column: a `.card` form. Strip: "Compose · opens your mail app". Fields Company, Role, Your name (optional): visible labels (mono `--step--1` `--muted`) above inputs; inputs `min-height: 48px; border: var(--bw-ink) solid var(--ink); background: var(--paper); padding: 0 var(--space-3);`. Submit `.btn--primary`. Prefilled from `?for=` and `role` by JS.
- Toast (copy confirmation): `role="status"`, `position: fixed; bottom: var(--space-5); left: var(--gutter); z-index: var(--z-toast); background: var(--ink); color: var(--paper); border: var(--bw-ink) solid var(--ink); padding: var(--space-3) var(--space-4); font: var(--step--1) var(--font-mono);`. Fade over `--dur-fast`, stays 2.5s.
- No ink band, no rotated form, no shadow.

### 4.20 Footer

- `border-top: var(--bw-ink) solid var(--ink); padding: var(--space-7) 0 var(--space-9);` (28px / 40px).
- Flex `justify-content: space-between; flex-wrap: wrap; gap: var(--space-4); align-items: center;`.
- Left: `lockup.svg` at 32px tall (about 117px wide), `alt="Niranjan P N"`. Then "© 2026 Niranjan P N · Coimbatore" (static year).
- Right: "Built with Next.js and hand-written CSS. No templates." and "Back to top" (`href="#top"`, 44px target).
- Text `--step--1` body, `--ink-2`.

### 4.21 GitHub panel (island)

- A `.card` beside the §2 header at ≥900 (`grid-template-columns: minmax(0, 1fr) 340px` for the header row), stacked below the header otherwise.
- Strip: "Live from GitHub · fetched on load". No pulsing dot.
- Language bar: one 8px-tall row of flat segments in `--ink`, `--cobalt`, `--muted`, `--ink-2` with 1px `--card` gaps, plus a text legend. Not a skill bar, and no percentages shown as skill levels.
- `hidden` in static HTML; shown only when the fetch succeeds.

## 5. Motion

All durations come from tokens. The reduced-motion block in `tokens.css` sets them to 0ms and `--reveal-y` to 0, so components need no separate reduced-motion code for these.

**Allowed (complete list):**

| Motion | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| Fade-up reveal | `opacity` 0→1, `translateY(var(--reveal-y))`→0 | `--dur-base` (280ms) | `--ease-out` | first intersection, only for blocks that start below the fold, only under `html.js` |
| FIG. 1 bars draw in | `transform: scaleX(0→1)` | `--dur-slow` (400ms), stagger `--stagger` | `--ease-out` | first intersection |
| Leader lines draw in | `stroke-dashoffset` | `--dur-slow` | `--ease-out` | first intersection |
| Button fill slide | `::before transform: scaleX` | `--dur-base` | `--ease-out` | hover, focus-visible |
| Dialog and toast entry | `opacity`, `translateY(var(--reveal-y))` | `--dur-fast` (180ms) | `--ease-out` | open |
| Anchor scroll | `scroll-behavior: smooth` on `html` | browser | browser | link click; `auto` under reduced motion |

The nav progress rule changes with scroll position but has no transition; it is a state indicator, not an animation.

**Banned:** parallax; typewriter or streamed text; cursor followers or custom cursors; particles; scroll-jacking or smooth-scroll libraries; 3D, WebGL, Three.js; count-up numbers; magnetic buttons; hover lifts, translate-on-hover or tilt; sticky stacking cards; scroll-scrubbed tracks; per-letter animation; looping, pulsing or infinite animations; auto-advancing carousels; rotating seals; animated underlines under headings; sliding nav indicators; any animation longer than 400ms per element.

## 6. Accessibility rules

- **Focus:** `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }` globally. The 3px offset keeps the cobalt ring on the band colour (6.3:1 or better), never on ink, where cobalt is only 2.3:1. Do not remove outlines. SVG links use the `.hit` stroke instead (§4.8).
- **Skip link:** first focusable element, "Skip to content" → `#main`. `position: absolute; left: var(--gutter); top: -100px; z-index: var(--z-skip);` and `top: var(--space-3)` on focus. Ink background, paper text, `min-height: var(--tap-min)`.
- **Scroll padding:** `html { scroll-padding-top: var(--scroll-pad); }` so anchored headings clear the sticky nav.
- **Targets:** every button, nav link, standalone link (evidence, "Used in", contact, footer) and form control is at least `--tap-min` (44px) tall, via `min-height` with `display: inline-flex; align-items: center`. Links inside running sentences are exempt under WCAG 2.5.8, but keep their line height at 1.65 or more. FIG. 1 rows meet 44px at both layouts.
- **Reduced motion:** tokens go to 0ms; `html { scroll-behavior: auto; }`; `.will-draw` and reveal hidden states are never applied (the island checks `matchMedia('(prefers-reduced-motion: reduce)')` first).
- **No-JS:** every section, FIG. 1, all project fields, the email and the summary content are in the static HTML. Hidden-until-animated states exist only under `html.js`, added by an inline script before paint.
- **Colour is never the only signal:** the negative bar is hatched, points left and says "counts against"; the active nav link is also bold; links in text are underlined.
- **Forms:** visible labels, 1.5px ink borders (16:1 against their background, above the 3:1 needed for controls), errors in text.
- **Dialogs:** native `<dialog>` with `showModal()`, a labelled heading, Escape closes, focus returns to the trigger.
- **Landmarks:** `header` (nav), `main#main`, one `h1`, each section `aria-labelledby` its H2, `footer`.
- **Images:** the registered-design render has descriptive alt text and explicit dimensions. Brand SVG images in links have `alt=""` when the link has its own label.

## 7. Contrast table (WCAG 2.x, computed)

Computed with a node script using the WCAG relative-luminance formula. "Grid" rows composite `--grid` (cobalt at 6%) over the band, which is the worst case for text sitting on a drafting-grid line. AA needs 4.5:1 for normal text and 3:1 for large text and UI.

| Text | Background | Ratio | Result | Use |
|---|---|---|---|---|
| `--ink` | `--paper` | 16.04 | AAA | body, headings |
| `--ink-2` | `--paper` | 10.26 | AAA | secondary text |
| `--muted` | `--paper` | 6.09 | AA | labels, meta |
| `--cobalt` | `--paper` | 6.99 | AA | links, kickers, numerals |
| `--pencil` | `--paper` | 5.47 | AA | margin notes |
| `--ink` | `--sheet` | 14.51 | AAA | |
| `--ink-2` | `--sheet` | 9.28 | AAA | |
| `--muted` | `--sheet` | 5.51 | AA | |
| `--cobalt` | `--sheet` | 6.32 | AA | |
| `--pencil` | `--sheet` | 4.95 | AA | margin notes on sheet bands |
| `--ink` | `--card` | 17.48 | AAA | |
| `--ink-2` | `--card` | 11.18 | AAA | |
| `--muted` | `--card` | 6.64 | AA | dt labels, strips, placeholders |
| `--cobalt` | `--card` | 7.62 | AAA | |
| `--pencil` | `--card` | 5.96 | AA | |
| `--ink` | `--paper` + grid | 14.56 | AAA | hero |
| `--ink-2` | `--paper` + grid | 9.32 | AAA | hero lede |
| `--muted` | `--paper` + grid | 5.53 | AA | hero INID labels |
| `--cobalt` | `--paper` + grid | 6.35 | AA | hero INID codes |
| `--pencil` | `--paper` + grid | 4.97 | AA | hero margin note |
| `--ink` | `--card` + grid | 15.89 | AAA | figure labels |
| `--muted` | `--card` + grid | 6.03 | AA | figure axis words |
| `--cobalt` | `--card` + grid | 6.93 | AA | figure numerals |
| `--pencil` | `--card` + grid | 5.42 | AA | |
| `--paper` | `--ink` | 16.04 | AAA | primary button, toast, skip link |
| `--paper` | `--cobalt` | 6.99 | AA | primary button hover fill |
| `--card` | `--ink` | 17.48 | AAA | |

Non-text checks:

| Element | Against | Ratio | Result | Rule |
|---|---|---|---|---|
| Focus ring `--cobalt` | `--paper` / `--sheet` / `--card` | 6.99 / 6.32 / 7.62 | pass (≥3) | keep `outline-offset: 3px` |
| Focus ring `--cobalt` | `--ink` | 2.29 | fail | never let the ring touch an ink fill; the offset prevents it |
| `--rule` (16% ink) on `--paper` | `--paper` | 1.40 | decorative only | never the only boundary of an input or button; controls use 1.5px `--ink` |

Every recommended text pair passes AA. Do not pair `--muted` or `--pencil` with `--sheet` at sizes below `--step--1`, and never place text on `--ink` other than `--paper` or `--card`.

## 8. S10 self-check

Gate S10 fails if any two of these match the reference hero. Ours matches on none.

| Criterion | Reference hero | Ours | Why they differ |
|---|---|---|---|
| Background hue + accent hue | paper `#f4f1ea` (≈42°) + signal orange `#ff4f1a` (≈14°) | paper `#f3f0e8` (≈44°) + cobalt `#2340c8` (≈230°) | The background family is the same; the accent is 144° away on the hue wheel, so the pair differs. Pencil (≈3°) is limited to margin notes and never appears in the hero's buttons, headings or fills (DECISIONS #9). |
| Display font | Bricolage Grotesque 800, grotesque sans | Source Serif 4, 600–700, serif with optical sizing | Different classification (serif vs grotesque). |
| Logo construction | wordmark "Vinoth P" + orange dot; favicon letter + orange circle | NA monogram: geometric strokes, shared N/A stem, ink + cobalt, no dot | Monogram vs wordmark-plus-dot. |
| Hero layout | 1.08fr / .92fr: name H1, badges, tagline, CTAs left; certificate card deck right; 4-cell facts strip below | 2fr / 1fr: status line, positioning-sentence H1, lede, CTAs left; INID bibliographic `dl` right; no card, no strip, drafting grid behind | Sentence H1 instead of name; text-only right column; no stats. |
| Button style | 2px ink border, 3px offset hard shadow, lifts −2px on hover, primary turns orange | 1.5px ink border, no shadow, no lift, fill slides in from the left; primary ink, hover cobalt | No shadow and a different hover mechanic and colour. |
| Heading underline | hand-drawn orange SVG stroke under one italic word, drawn on | none; mono cobalt kicker above the H2 | No underline of any kind on headings. |

Secondary resemblances to keep an eye on (not gated): 18px / 1.65 body, a mono uppercase kicker above H2, and "Ctrl K" plus "30-sec summary" in the nav. All three are required by §6 or §8. Keep the kicker free of counters and rule-line prefixes so it stays distinct.

## 9. Do not

Copied from PATTERNS.md's do-not-copy list. None of these may appear in any form.

1. Paper `#f4f1ea` with signal orange `#ff4f1a` (and his `--accent-ink: #b23808`, `--tint: #ebe6dc`).
2. Fonts: Bricolage Grotesque, Public Sans, Instrument Serif, IBM Plex Mono, Caveat. Replace the current Caveat margin-note font with Kalam.
3. Offset hard-shadow buttons and cards (`box-shadow: 3px 3px 0 var(--ink)`, hover `translate(-2px, -2px)`). Remove the current `.mail-btn`, `.fig2 figure` and `.cert` shadows.
4. A hand-drawn underline under a heading word (`.pen`, `.u`: a bezier SVG stroke drawn on). Remove the current `PenUnderline` under "explain itself".
5. The holographic certificate card and deck (`.holo`, `.deck`).
6. Certificate "stamps" and the rotating seal. Remove the current `Stamp` ("Strong fit / Reviewed, 2026").
7. Three.js dot morphs.
8. A letter + coloured dot logo (wordmark "Vinoth P" + orange "."; favicon "V" + orange circle).
9. Name-as-H1 at 6–9rem with an orange misregistered text-shadow, and the per-letter "press" animation.
10. The "5× Globally certified" badge with a sheen sweep.
11. Rotated rubber-stamp labels: `.for-stamp` (−2°), project `.tag` (−3°), `.award__seal`.
12. CSS-counter chapter kickers "01 —" followed by a 38px rule.
13. Outlined project index numerals that fill orange on hover, and the alternating ink project cards.
14. The sticky "sheets pile up on a desk" project stack.
15. Keycap skill chips with a typing animation, and italic serif skill-group names.
16. A paper-grain noise overlay, crop marks and a registration target.
17. The orange ink cursor, magnetic buttons, and the pointer-following radial light on cards.
18. A Day 1 → 90 track scrubbed by scroll.
19. A full ink contact band with a rotated form card on an orange shadow.
20. His copy and labels: "survive production", "Receipts", "Ask my portfolio", "Let's work together", "Hire me", "Write the email for me", "Recruiter in a hurry?", "Interrogate my portfolio", "a printed proof sheet".
21. Facts about the registered design taken from his site (design number, dates, co-inventors, mentors, airbag description).

Also banned by §2, §6 and §9: UI kits and Tailwind; rounded corners; shadows; gradients other than the drafting grid; blur and glassmorphism; dark mode as default; Inter, Poppins, Space Grotesk, Montserrat; emoji icons; icon-in-circle grids; skill bars or percentages; fake browser mockups; stock 3D; Title Case headings; `--pencil` anywhere except margin notes.
