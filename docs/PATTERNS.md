# Patterns: reference study for "The Filing"

Written by A1 Recon on 2026-11-28. Owner decisions in `docs/DECISIONS.md` take precedence over this file.

## Read this first

- `/docs/refs/` contains no images. No layout screenshots were found in `/public`. The only non-brand image was the owner's registered-design render. It is now at `docs/assets/registered-design-baby-chair.jpeg` (1280×675 JPEG) and is **content for §6**, not a layout reference.
- So every number below comes from the reference site's own source: `vinoth322006/portfolio` at commit depth 1, files `index.html`, `css/style.css` (870 lines) and `js/*.js`. I also fetched the live site, https://vinoth322006.github.io/portfolio/. Its section order, nav and features match the repo.
- Where `style.css` declares a rule twice, I give the later value, because that is the one that renders. For example, `.cards` is declared with 3 columns at line 196 and changed to 1 column at line 776.
- Rule: take structure, leave identity. Verdicts follow BUILD_PROMPT §2.2, §6, §8 and §9.

## Per-view metrics

Global values: `--maxw: 1140px`, gutter `--g: 20px`, rising to `40px` at ≥900px (1060px of content on desktop). Body text is `1.125rem/1.65` (18px). Nav is 64px tall plus a 3px progress bar. Section padding is `80px 0`, rising to `104px 0` at ≥900px. The section header is `max-width: 760px` with `margin-bottom: 40px`. Section H2 is `clamp(2.3rem, 5vw, 3.6rem)`, which is 36.8–57.6px.

| View | Grid (cols / gutter) at ≥900px | Max content width | Vertical spacing | Type steps (px) and ratio | Card density | Where the eye lands first |
|---|---|---|---|---|---|---|
| Nav | flex, gap 20; links show at ≥1100px | 1140 | 64px bar + 3px progress | wordmark 23.2 / links 15.5 | 7 links + 3 buttons | wordmark "Vinoth P." |
| Hero (`.hero__grid`) | 1 col below 900; `1.08fr .92fr`, col-gap 40 (≈551 / 469px) | 1140 | top 40px, 56px at ≥900; bottom 0; facts strip `margin-top: 32px` | H1 up to 144 (`9rem`), 64 at 360px; tagline 29.6; lede 18.4; body 18. H1 is 8× body | 2 CTAs, 2 credential badges, a 5-card deck, a 4-cell facts `dl` (2 cols on mobile) | the name H1, with its orange offset text-shadow |
| At a glance (`.glance`) | 2 cols, gap 14; 4 cols, gap 18 at ≥900 | 1140 | `36px 0 8px` | numeral 48 / caption 15.2, ratio 3.2 | 4 per row | orange numerals |
| About (`.two`) | `1fr 2.2fr`, gap 40 (≈319 / 701px) | text 70ch | 80 / 104 | lead para 25.6 / body 18, ratio 1.42 | text only | H2 |
| Projects head (`.proj-head`) | `1fr 340px`, gap 22 | 1140 | header `margin-bottom: 40px` | H2 57.6 | 1 GitHub panel | H2 |
| Featured project (`.feature`) | `1.55fr 1fr`, gap 40, padding 40; `.pbr` row `9.5rem 1fr` | 1140 | `margin-top: 28px` to the cards | h3 35.2 / dd 16.6, ratio 2.1 | 1 per row, with a 2×2 metrics grid beside it | the dot-cloud canvas |
| Project cards (`.cards`) | 1 col, gap 28; card inside `1.05fr 1fr`, col-gap 56, padding `34px 40px 28px` | 1140 | sticky stack, each card 14px lower | index numeral 70.4 / h3 35.2 / body 17.3. Ratios 2.0 and 2.0 | 1 per row, about 1 per viewport (sticky) | outlined "02…07" numerals and the rotated tag |
| Experience (`.exp`) | `1.6fr 1fr`, gap 32 (≈628 / 400px) | 1140 | timeline gap 22; card padding `24px 26px` | h3 21.6 / body 16, ratio 1.35 | 3 stacked items + 1 aside | the orange mono date line |
| Skills (`.skills > .skill`) | rows `1.1fr 1.9fr 1fr`, col-gap 36 | 1140 | row padding `30px 0 32px` | group name 36.8 (italic serif) / chip 14.4, ratio 2.56 | 6 rows, 3–4 per viewport | italic group name |
| Achievements (`.awards`) | 2 cols, gap 18 at ≥760; wide item spans 2, inner `1.25fr 1fr`, gap 28 | 1140 | items padding `22px 24px` | big label 24 / h3 18.4, ratio 1.30 | 1 wide + 6 in 3 rows | the wide card's orange headline |
| Certifications (`.stamps`) | `repeat(auto-fill, minmax(150px, 1fr))`, gap `24px 18px`; head `1fr auto`, gap 40 | 1140 | groups gap 38 | stamp issuer 16.8 / name 13.4 | 6 per row at 1060px; 3 groups (5 / 6 / 6) | the rotating "17" seal (210px) |
| 90-day plan (`.plan`) | 3 cols, gap 18 (≈341px each) | 1140 | track `margin-bottom: 50px` | h3 20.8 | 3 per row | the "Day N" marker |
| Ask (`.ask-wrap`) | 1 col | 860 | form padding 20 | input 17.3, 52px tall | 6 suggestion chips | the input |
| Contact (`.contact__grid`) | `1.15fr 1fr`, gap 56 (≈556 / 484px), on an ink band | 1140 | 80 / 104 | H2 76.8 / email 36.8 / body 17.9 | 4 buttons + a 3-field form | H2 |
| Footer (`.foot`) | flex, space-between | 1140 | `26px 0 36px`, border-top 2px | 14.7 | 2 lines | none |
| Dialogs | summary `min(560px, 100vw - 28px)`, padding 28; palette `min(640px, 100vw - 24px)`, top `12vh`, max height 560, rows 46px | — | — | summary H2 30.4 | summary: 3 facts + 3 numbered reasons + 3 buttons | the title |

**Type scale.** The reference has no fixed modular ratio. Its heading steps run 18 → 25.6 → 35.2 → 57.6 → 76.8 → 144, which is about 1.4 per step, with one 2.5× jump to the name. Ours is a fixed 1.25 (§6): 18 / 22.5 / 28.1 / 35.2 / 43.9 / 54.9, with H1 at `clamp(2.6rem, 6vw, 4.6rem)` (41.6–73.6px). That gives a calmer hierarchy than his. Suggested mapping: H2 2.75rem (44px), H3 1.75rem (28px), kicker and labels 0.8rem.

**Breakpoints in the reference:** 420, 520, 640, 700, 760, 900 (main), 1040, 1100 (nav), 1280 (keyboard hint). Recommendation: reduce these to 640 / 900 / 1100.

## Patterns

Totals: 22 patterns. 6 ADOPT, 12 ADAPT, 4 REJECT.

### 1. Content wrap and gutters (ADAPT)
- **Reference:** `.wrap { max-width: 1140px; padding: 0 var(--g) }`, with `--g` at 20px, rising to 40px at ≥900px.
- **Reason:** the gutter rhythm works at 360px and on desktop. The width is fixed by §6.
- **Mapping:** max width is 1120px (§6). Gutter is 20px, rising to 40px at ≥900. Every section is a "sheet" inside this wrap.

### 2. Section rhythm and alternating bands (ADAPT)
- **Reference:** `.section { padding: 80px 0 }`, rising to 104px at ≥900. `.section--tint` alternates the background (About is plain, Projects tinted, Experience plain, and so on).
- **Reason:** alternating bands mark where one section ends and the next begins, without extra rules.
- **Mapping:** alternate `--paper` and `--sheet`, keeping 80/104px padding. Each band carries "Sheet x of y" at top right, in mono `--muted`. The 24px `--grid` drafting pattern appears only on the hero and figure frames.

### 3. Section header: kicker, H2, intro (ADAPT)
- **Reference:** `.sec-head` (max 760px, `margin-bottom: 40px`). The `.kicker` is mono 0.82rem, uppercase, `letter-spacing: .12em`, orange-ink, and gets a CSS-counter prefix "01" plus a 38px rule. The H2 has one word wrapped in `.pen`. `.sec-intro` is 1.12rem, max 62ch.
- **Reason:** the kicker + H2 + intro stack scans fast. The counter and the pen word are his.
- **Mapping:** kicker reads "§ 4 — CLAIMS" in cobalt JetBrains Mono, with no rule-line prefix. Then a Source Serif 4 H2 in sentence case, with no underline or italic swap. Then one intro line of at most 22 words.

### 4. Sticky nav with active section and progress bar (ADAPT)
- **Reference:** `position: sticky`. A border appears after 8px of scroll (`.is-scrolled`). An IntersectionObserver with `rootMargin: '-45% 0px -50% 0px'` sets `aria-current="location"`. A 3px progress bar scales on X. Links collapse into a menu below 1100px; the menu closes on Escape and on link click. The bar also holds the search button, "30-sec summary" and "Hire me". He uses `backdrop-filter: blur(8px)` on a 94% paper background.
- **Reason:** §8 already lists the same nav features. The active-section logic and the menu behaviour are standard.
- **Mapping:** nav-logo.svg (28–32px), then Work, Experience, Claims, Record, Contact, then Ctrl+K, "30-sec summary" and Resume. The active link gets a static 2px cobalt underline, not his sliding ink bar. The progress bar is a 2px ink rule. Use a solid `--paper` background with no blur, to keep away from glassmorphism.

### 5. Hero composition and status line (ADAPT, must differ for S10)
- **Reference:** a 2-column grid (`1.08fr .92fr`). Left column: a bordered status pill with a green dot, the name H1 (6–9rem, offset orange shadow), credential badges, a tagline with a hand-underlined word, a lede, 2 CTAs (`btn--lg`, 54px), and a "30-second summary" text link with a Ctrl K hint. Right column: a certificate deck. Below: a 4-cell facts strip that includes CGPA.
- **Reason:** the order works (status, claim, proof, action, summary link). But hero layout is an S10 criterion. FACTS.md also bars CGPA from the hero.
- **Mapping:**
  - Use an asymmetric text column of about 8/12, holding the status line, the positioning-line H1 (max about 16ch), a 2-line lede and the CTAs (View work: primary ink fill; Resume: outline). Under them, a text link: "Read the 30-sec summary · or press Ctrl K".
  - A narrow right column of about 4/12 holds a bibliographic `dl` styled as patent INID codes: (72) Applicant, (54) Roles, (45) Available from May 2027, Location. It has no visual card and no stats.
  - Write the status line as plain mono text, "Open to Full Stack & ML Engineer roles · from May 2027". No pill and no green dot.
  - The drafting grid sits behind the hero.
  - FIG. 1 follows directly as §1, so the hero needs no proof tiles.

### 6. Personalisation via `?for=Company&role=Role` (ADAPT)
- **Reference:** `main.js` reads the params and cleans them (`/[<>"`{}]/` stripped, whitespace collapsed, at most 40 chars). It adds `html.is-personal`, fills every `[data-for]` via `textContent`, unhides `[data-for-hidden]`, sets `document.title`, and prefills the contact form's company and role. CSS swaps `.when-generic` and `.when-personal` spans in headings. Visually it is a `.for-stamp`: an orange bordered label rotated −2°.
- **Reason:** the mechanism is safe (`textContent`, length cap) and §8 asks for it. The rotated stamp is his.
- **Mapping:** PersonalisationBanner island shows a filing header line: "Prepared for: <Company> · Role: <Role>", in mono, unrotated, with a 1px rule. §7 First 90 days ships in the static HTML with `hidden` and is revealed only when `for` is present. The role param picks the Full Stack or the ML variant of the plan. The same params prefill the §9 form. With JS off, none of this shows, which is correct.

### 7. 30-second summary dialog (ADOPT)
- **Reference:** a native `<dialog>`, `min(560px, 100vw - 28px)`, padding 28, with a 44px close button inside `form method="dialog"`. Clicking the backdrop closes it. Content: a kicker, an H2, 3 fact rows, an "Why talk to him" ordered list of 3, and 3 action buttons. It opens from the nav and from a hero link. Entry is `lift` (opacity, 10px, .25s).
- **Reason:** this is the 30-second recruiter path that §1 needs. A native dialog gives focus trapping and Escape for free.
- **Note:** cap it at 5 bullets from FACTS.md plus a Resume button (§8). Use our card style with no 10px hard shadow. With JS off, the trigger should be a link to an in-page `#summary` block so the content stays reachable.

### 8. Command palette, Ctrl/⌘K and "/" (ADOPT)
- **Reference:** `extras.js`. A `<dialog>` 640px wide, at `12vh` from the top. It uses ARIA `role="combobox"` with a `listbox`, `aria-activedescendant`, arrow keys, Enter and Esc. Commands are sections, actions (summary, resume, copy email, write email) and links. Matching uses label prefix +3 and keyword +2. If the query looks like a question (ends in "?" or has 2+ words) and the top BM25 hit reaches the threshold, an "Answer:" row is inserted first. If nothing matches, an "Ask by email" row opens a prefilled mailto. The kbd label switches to ⌘ on Mac. The footer key legend is hidden on `pointer: coarse`.
- **Reason:** §5 lists CommandPalette as an island. This version is accessible and shares the Ask index.
- **Note:** label sections with § numbers ("§ 4 Claims"). Use text glyphs for row icons, never emoji. The nav button works as a plain link to `#contents` when JS is off.

### 9. Ask box: BM25 over hand-written notes (ADAPT)
- **Reference:** `ask.js` has 37 notes shaped `{t, k, a, s}` (title, keywords, answer, sources).
  - Index weights: title ×2, keywords ×3, answer ×1.
  - Settings: `K1 = 1.3`, `B = 0.55`, `THRESHOLD = 2.2`. There are stop-word, alias and synonym maps, plus a crude stemmer. Weak words are down-weighted to 0.35.
  - The UI shows "Receipts" links, a "Related:" button when the second hit scores ≥0.9× the threshold, and a mailto fallback with the question prefilled. A meta line reads "Ranked 37 notes in 0.1 ms · best match …, score 4.2". There are 6 suggested-question chips.
  - Answers are streamed 3 characters per frame.
- **Reason:** the retrieval design and the honest "below my confidence bar" fallback are good. The streaming reads as typewriter text, which §6 bans.
- **Mapping:** this becomes "§ 8 Ask the filing". Use 40–60 notes in `/content/notes/*.md` with frontmatter for title, keywords and sources, validated by zod. Sources are labelled "Evidence" and link to section anchors. Answers render instantly. Keep the meta line and the chips. The fallback is a prefilled email to the confirmed address.

### 10. Project presentation: featured project, then cards (ADAPT)
- **Reference:** one `.feature` (`1.55fr 1fr`, padding 40) with a `dl.pbr` (Problem / What we built / Result; `dt` column 9.5rem, mono uppercase). A side column holds a visual and a 2×2 metrics grid. Then 6 `.card`s, one per row, each an internal 2-column grid (title + description | bullets; links | tech). There is a "Tech" label chip and an "Also built…" paragraph with a link to all repos.
- **Reason:** the labelled `dl` is the clearest way to make claims checkable in 3 minutes.
- **Mapping:**
  - §2 "Description of the work". Aegis ClaimAssist runs full width as the featured entry. It uses a `dl` with a ~9.5rem mono `dt` column holding the 7 §8 fields: Problem / What I built / My role / Result / Stack / Links / What I'd do differently. Fields marked TODO are omitted with a `MISSING FACT` comment.
  - The side column is a figure frame, "FIG. 2 — Claim workflow", with "Sheet" numbering. It shows a real screenshot when one exists. Otherwise it shows the 9-stage workflow drawn in SVG from FACTS.
  - MedEquip and AI Automation Agent sit 2-up below (`1fr 1fr`, gap 28 at ≥900px), giving an asymmetric 1 + 2 layout. MovieMind and SafeX stay out until their TODOs are filled.
  - Every field stays expanded. The current site's accordion hides content from no-JS readers; see "Carry forward".

### 11. Sticky-stacking project sheets, alternating ink cards, outlined index numerals (REJECT)
- **Reference:** at ≥900px wide and ≥680px tall, cards are `position: sticky` with a 14px step and scale down by .03 per depth. Every even card is an ink card. Big outlined "01" numerals (`-webkit-text-stroke`) fill orange on hover.
- **Reason:** the scroll-linked pile is close to scroll-jacking (§6 ban) and is one of his signature visuals. The outlined numerals with orange fill are his identity.

### 12. Live GitHub panel (ADOPT)
- **Reference:** a 340px aside beside the projects header. It fetches `users/{u}` and `repos?per_page=100&sort=pushed` from the visitor's browser and caches them in `sessionStorage` for 10 minutes. If the fetch fails it stays `hidden`. It shows the repo count, the latest push with relative time (`Intl.RelativeTimeFormat`), and a language bar (top 4 + Other).
- **Reason:** §5 GitHubPanel asks for exactly this, including hiding on failure.
- **Note:** use a mono label like "Live from GitHub · fetched on load", no pulsing dot, and ink/cobalt/muted shades for the bar. Exclude forks.

### 13. Experience and education split (ADAPT)
- **Reference:** `.exp` is `1.6fr 1fr` (gap 32). Timeline cards (padding `24px 26px`) carry a mono date line, H3, org and bullets. An `aside.edu` holds education with CGPA. Above 700px there is a vertical spine that "inks in" with scroll.
- **Reason:** the date-first entry is easy to scan. We have one role, and §8 puts education in §6.
- **Mapping:** §3 Experience is a single Aroganam entry in the wide column. Its mono date line reads "May 2026 · 1 month · Coimbatore". Use FRD numbers from FACTS (22 profile attributes, 11 feature areas). The narrow column holds a FIG-style "Scope" list: frontend, backend, REST API integration, database design. Leave out the scroll spine. Education and CGPA move to §6.

### 14. Skills as rows with "Used in" (ADOPT)
- **Reference:** `.skills > .skill` rows, `1.1fr 1.9fr 1fr`, col-gap 36, padding `30px 0 32px`, separated by 1.5px rules. The columns are group name | tools | "Used in" links to project anchors.
- **Reason:** this is §8 §5 "Materials & methods" almost exactly, and it enforces the rule that every skill needs a project.
- **Note:** take the structure only. Leave out the keycap chips (7px radius, `box-shadow: 0 3px 0`), the typing animation and the italic Instrument Serif group names. Group names use Source Serif 600. Tools are a plain comma or middot list. The link label is "Used in →".

### 15. Achievements grid → prosecution history (ADAPT)
- **Reference:** `.awards`, 2 columns at ≥760, with one `.award--wide` spanning both (inner `1.25fr 1fr`). Each item leads with a big orange label ("Top 35 / 318"). The wide item is the registered design, with a Three.js dot-chair animation and a rotated "Design No." seal.
- **Reason:** one wide lead item over a grid of small ones gives clear priority. But §8 merges achievements into a timeline, and the visuals are his.
- **Mapping:** §6 is a single-column `ol` timeline with columns date | kind | entry (the current site's `110px 130px 1fr` grid). The Aug 2024 registered-design entry breaks out to full width as a figure frame: "FIG. n — Registered design: baby chair with integrated airbag". It uses the owner's render from `docs/assets/` (copied to `public/` with a clean name; width 1280, height 675, real alt text) and a mono caption. Call it a "registered design", never a "patent".

### 16. Certification stamps, seal, verify dialog and hero credential deck (REJECT)
- **Reference:** rubber-stamp grid (`.stamp`, rotated, noise-masked, "thump" animation). A rotating SVG seal reading "VERIFIED · 17 CERTIFICATIONS". A "Verify my credentials" dialog. In the hero, a holographic card (`.holo`) with a foil gradient and pointer tilt, a 5-card deck, and a "5× Globally certified" badge with a sheen.
- **Reason:** all of this is on the §2.2 avoid list, or is his signature. We have 1 certification and 1 course, so a verify dialog has nothing to verify. They become 2 rows in §6, with the AWS item labelled "Course".

### 17. At-a-glance stat tiles with count-up (REJECT)
- **Reference:** 4 tiles (`box-shadow: 4px 4px 0`) with numbers that count up over 1300ms and an ink flood on hover.
- **Reason:** count-up is not on the §6 allowed-motion list. Hard-shadow tiles are his. FIG. 1 already covers "why shortlist" with evidence links.

### 18. First 90 days (ADAPT)
- **Reference:** 3 columns (gap 18). Each step has a mono day-range chip, an H3 and 3 bullets. Above them, a Day 1 → 90 track scrubbed by scroll position. The section always shows; the heading gains "at <Company>" when personalised.
- **Reason:** a 3-phase plan is a strong personalised close. The scroll-scrubbed marker is scroll-linked motion and is his.
- **Mapping:** §7 renders only with `?for=` (see pattern 6). It has 3 columns: "Days 1–30 / 31–60 / 61–90". The text varies by role (Full Stack or ML) and every claim in it is a plan, not a fact. No track animation. Use a static ruled timeline with cobalt numerals.

### 19. Contact: compose-email form, copy email, toast (ADAPT)
- **Reference:** an ink band (`.contact`) with a large email link, a "Copy email" button that writes to the clipboard and shows a `role="status"` toast, link buttons, and a form (company, role, optional name) that builds a mailto subject and body. The form card is rotated −1.2° with an 8px orange hard shadow.
- **Reason:** the composed mailto has no backend and needs no keys, which fits §2.6. The ink band and rotated card are his look.
- **Mapping:** §9 Correspondence on `--sheet`. The email is a visible `mailto:` link in the static HTML (S4). Add a copy button and a toast. The form fields (Company, Role, Your name) are prefilled from params. Then add GitHub, LinkedIn, LeetCode and Resume. Buttons follow §6: 1.5px ink border, ink fill sliding in from the left, no shadow, no rotation.

### 20. Progressive enhancement and accessibility baseline (ADOPT)
- **Reference:**
  - An inline script adds `html.js` before paint. Scroll reveals hide only blocks that start below the fold ("nothing visible ever blinks").
  - Skip link, `scroll-padding-top: nav + 12px`, a 3px `:focus-visible` outline, and `@media (pointer: coarse)` raising small buttons to 44px.
  - Every dialog is native. Every animation sits behind `prefers-reduced-motion`, which also zeroes delays.
- **Reason:** this maps straight onto gates S4, S6 and S7.
- **Note:** focus colour is cobalt. Reveal is fade-up only (opacity + 8px, 180–400ms).

### 21. Motion and texture layer (REJECT)
- **Reference:**
  - Letterpress name with per-letter "press" animation and orange offset shadow.
  - Hero "rise" stagger (18px, up to 1.34s of delay). Scroll reveal with 28px drop and tilt.
  - Magnetic buttons, an orange "ink cursor" follower, and a pointer-following radial light on cards.
  - A fixed SVG paper-grain overlay (`body::before`, z 90).
  - Crop marks and a registration target around the hero.
  - Three.js dot morphs (`dots.js`, `widgets.js`).
- **Reason:** cursor followers, 3D and particle-like dots are banned (§6). The rest is his signature. All of it costs JS or paint budget (S5).

### 22. Footer (ADOPT)
- **Reference:** a 2-part flex row, `space-between`, border-top 2px ink, padding `26px 0 36px`, holding copyright and a "Built with… / Back to top" line.
- **Reason:** simple and complete.
- **Note:** content per §8: lockup, "© 2026 Niranjan P N · Coimbatore", "Built with Next.js and hand-written CSS. No templates.", and back to top. Use a 1.5px rule.

## Do-not-copy list

From BUILD_PROMPT §2.2 (all REJECT):
1. Paper `#f4f1ea` with signal orange `#ff4f1a` (and his `--accent-ink: #b23808`, `--tint: #ebe6dc`).
2. Fonts: Bricolage Grotesque, Public Sans, Instrument Serif, IBM Plex Mono, Caveat. **The current site loads Caveat for margin notes; replace it with Kalam.**
3. Offset hard-shadow buttons and cards (`box-shadow: 3px 3px 0 var(--ink)`, hover `translate(-2px, -2px)`). **The current site's `.mail-btn`, `.fig2 figure` and `.cert` use this; remove it.**
4. A hand-drawn underline under a heading word (`.pen`, `.u`: a bezier SVG stroke drawn on). **The current site's `PenUnderline` under "explain itself" is this; remove it.**
5. The holographic certificate card and deck (`.holo`, `.deck`).
6. Certificate "stamps" and the rotating seal. **The current site's `Stamp` ("Strong fit / Reviewed, 2026") is this; remove it.**
7. Three.js dot morphs.
8. A letter + coloured dot logo (wordmark "Vinoth P" + orange "."; favicon "V" + orange circle).

Other signature items found in his source:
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
20. His copy and labels: "survive production", "Receipts", "Ask my portfolio", "Let's work together", "Hire me", "Write the email for me", "Recruiter in a hurry?", "Interrogate my portfolio", "a printed proof sheet". Our labels come from §8 ("Ask the filing", "Correspondence", "30-sec summary").
21. Facts about the registered design taken from his site (design number, dates, co-inventors, mentors, airbag description). These are not in FACTS.md. See open questions.

## Distinctness check inputs (gate S10)

For a script or agent to compare against our hero. Reference values come from `style.css` and `index.html`.

| Criterion | Reference hero | Ours (from §6) | Match? |
|---|---|---|---|
| Background hue family + accent hue | bg `#f4f1ea` (warm paper, hue ≈42°, L≈94%). Accent `#ff4f1a` (red-orange, hue ≈14°). Accent text `#b23808` (hue ≈21°) | bg `#f3f0e8` (warm paper, hue ≈44°). Accent `#2340c8` (cobalt, hue ≈230°). Pencil `#b3302a` (hue ≈3°) for margin notes only | Pair differs, because the accents are 144° apart. **The background alone is the same family.** Keep pencil off buttons, headings and fills, or the accent test gets close (pencil 3° vs his 14°). |
| Display font | Bricolage Grotesque 800, `letter-spacing: -0.05em` on H1 | Source Serif 4, 600–800, opsz | Differs |
| Logo construction | wordmark "Vinoth P" (Bricolage 800, −0.045em) + orange "."; favicon letter "V" + orange circle | NA monogram: geometric strokes, N's right stem shared as A's left leg, ink + cobalt (`nav-logo.svg`) | Differs |
| Hero layout | 2-col `1.08fr .92fr`: name H1 + badges + tagline + lede + 2 CTAs on the left, credential card deck on the right, 4-cell facts strip below | ~8/12 text column (status, positioning-sentence H1, lede, CTAs) + ~4/12 INID bibliographic `dl`; no visual card, no stats strip, drafting grid behind | Differs if built as pattern 5 |
| Button style | 2px ink border, square, offset hard shadow 3px (2px small), hover lifts −2px; primary ink fill turning orange on hover; heights 40 / 48 / 54 | 1.5px ink border, square, no shadow, ink fill slides in from the left on hover; primary ink fill, paper text | Differs. Both are square with an ink border, so the shadow and hover are what tell them apart. |
| Heading underline treatment | hand-drawn orange SVG stroke under one italic-serif word per heading, drawn on | none; mono cobalt kicker above the H2 | Differs |

Secondary resemblances, not S10 criteria but worth watching:
- Body text is the same size and leading (18px / 1.65).
- Both use a mono uppercase kicker above the H2.
- Both nav bars hold "Ctrl K" and "30-sec summary" buttons, which §8 requires.

## Carry forward from the current base

The owner decided to evolve `src/` (DECISIONS.md #1). Notes are file by file.

### `src/app/layout.tsx`
- **Keep:** the `next/font/google` pattern, `Source_Serif_4` with the `opsz` axis, the `metadata` and `viewport` exports, `lang="en"`, `colorScheme: "light"`.
- **Change:**
  - Fonts: add IBM Plex Sans (body), JetBrains Mono (kickers, labels) and Kalam (notes), Latin subset only, used weights only.
  - `icons`: point at `/brand/favicon.svg` plus `favicon.ico` (16/32/48) and an apple-touch-icon (180). The current `/image.jpg` was deleted, so the icon is broken today.
  - `themeColor`: `#ffffff` → `#f3f0e8`.
  - Metadata: add `metadataBase`, canonical, an OG image (1200×630 from `lockup-paper.svg`), and JSON-LD Person + ProfilePage. Put the positioning line in the description.
  - Add `<Analytics />` from `@vercel/analytics`.
- **Remove:** the `Caveat` import (his font). Remove the italic style if nothing uses it.

### `src/app/page.tsx`
- **Keep:**
  - Section ids `#work`, `#claims`, `#history`, `#contact`, the skip link, and the "Sheet x of y" heads.
  - The H1 text, which is exactly the §1 positioning line.
  - Claims as an `<ol>` with "What is claimed is:".
  - The Materials `dl` and the prosecution history `ol` (date | kind | body).
  - The INID-code front matter, (72) and (54) and so on, which becomes the hero's right column in pattern 5.
  - Two existing margin notes that are true and fit the "max 1 per section" rule: "that's what SHAP is for" (hero) and "yes, it's a little biased" (FIG. 1).
- **Change:**
  - Nav: use the §8 items with `nav-logo.svg`.
  - Hero: add the status line, the 2-line lede and the CTAs. Drop the 39 / 75 / 1 facts list.
  - FIG. 1: the decision tree becomes the SHAP waterfall from §6.
  - Work: always-open cards with the 7 fields.
  - The "Patent" section moves into §6 as the registered-design entry with the real image.
  - Claims: rewrite from FACTS. Each claim links to its evidence.
  - Materials: add "Used in →" links.
  - Add §3 Experience (Aroganam), §7 (conditional), §8 Ask the filing, and the summary dialog.
  - Footer: use the §8 text and a static "© 2026". It currently uses `new Date().getFullYear()`.
- **Remove:**
  - The `/me.jpg` "Fig. 2" portrait and its "me, but illustrated" note. The file is deleted, so it would 404.
  - `PenUnderline` and `Stamp`.
  - The "(10) No. NPN-2027-AIML" document number. It reads like an official number; see open questions.
  - Every "design patent" / "patent I hold" / "granted" wording.
  - Claim 5 (JWT refresh rotation, Argon2, RBAC), which is not in FACTS.
  - "Real time" in claim 2, which is not in FACTS.
  - The `chairParts` list (102–116). It is invented detail.

### `src/app/globals.css`
- **Keep:**
  - Hand-written CSS, `.wrap`, `.skip`, `:focus-visible`, the reduced-motion `scroll-behavior` fix, `overflow-x: clip`.
  - `.sheet-head` (2-col `1fr 1.25fr`, 1.5px ink top rule, 22px top padding).
  - The claims grid `52px 1fr`, materials rows `240px 1fr`, and history grid `110px 130px 1fr`.
  - Tabular numerals, the `.t-lead` / `.t-num` leader-line styles, and `.fig-cap`.
- **Change:**
  - Move the tokens to `/styles/tokens.css` with the §6 values. `--paper #fff` becomes `#f3f0e8`. `--red` becomes `--pencil #b3302a`, used for margin notes only; links and numerals move to `--cobalt`. `--hair` becomes `--rule`.
  - Body font: serif → IBM Plex Sans. Serif is for display only.
  - H1: weight 400 → 600–800, size `clamp(2.6rem, 6vw, 4.6rem)`.
  - `.wrap`: 1200 → 1120.
  - Split the rules into CSS Modules per component.
- **Remove:**
  - `@import "tailwindcss"` (§2.5). Replace Preflight with a short reset.
  - `.stamp`, `.pen-underline`, and the `.mail-btn` red fill with its 6px hard shadow.
  - The `.fig2` and `.cert` hard shadows.
  - The masthead `backdrop-filter` blur.
  - Red hover tints (`--red-tint`).

### `src/components/patent.tsx`
- **Keep, as ideas:**
  - The `Numeral` leader-line helper, for the ≤3 reference-numeral spots.
  - `PenNote`: switch it to Kalam, rotate −1.5°, render it static, keep `aria-hidden` only if the note repeats visible text.
  - The `Reveal` concept, re-done as CSS plus a tiny IntersectionObserver (8px, ≤400ms).
- **Change:** split into the §5 islands: ShapWaterfall (<8 KB JS), CommandPalette, SummaryModal, AskTheFiling, PersonalisationBanner, GitHubPanel. Everything else becomes server components. Today the whole file is `"use client"`.
- **Remove:**
  - `framer-motion` usage throughout.
  - `FigureOne` (the decision tree) and the `#rough` turbulence filter.
  - `FigureThree`. The line drawing places the airbag "in front of the child, above the tray", which is not in FACTS and may be wrong.
  - `Stamp`, `PenUnderline`, `ScrollProgress` (re-done without framer), and `WorkList`. Its accordion server-renders only the first project body, which fails S4.
  - The email split joined on click. The email must be visible with JS off.
  - The Gmail-compose `window.open`, pending the owner's answer below.

### `src/data/profile.ts`
- **Move** to `/content/*.json` with zod schemas, and delete this file.
- **Fix against FACTS:**
  - "AI Powered ClaimAssist" → "Aegis ClaimAssist".
  - Generic `github.com/niranjananitha` links → `niranjananitha/Claim-Processing`, `/Cognizant-Project`, `/Ai-Agent`.
  - Drop the JWT/Argon2/RBAC point, "real-time" on MedEquip (keep it on the INDUSTRI credit-risk system, where FACTS has it), "repair-action triage", "role-based clinical dashboards", "preprocessing, feature engineering…", "Designed the data preprocessing, risk model and prediction pipeline", the "Child safety" note, and the "Patent / Design patent granted" kind.
  - Add the internship (May 2026) and the education entry with CGPA 7.15.
  - Skills: remove items not in FACTS (Image classification, Claude Code, Gemini, Google Stitch). Add YOLOv8. De-duplicate Firebase.
  - `patentImages` becomes the registered-design image entry (1280×675).
- **Email:** keep `niranjanperumalsamy@gmail.com` (confirmed). It is stored whole and shown as a `mailto:` link.

### Dependencies and config
- **Remove now (not imported anywhere in `src/`):** `three`, `@react-three/fiber`, `@react-three/drei`, `@tsparticles/react`, `@tsparticles/slim`, `react-tsparticles`, `react-icons`.
- **Remove once replaced:** `framer-motion`; `tailwindcss`, `@tailwindcss/postcss` and `postcss.config.mjs`.
- **Add:** `zod`, `@vercel/analytics`. Dev dependencies for the verify scripts: `@playwright/test`, `@axe-core/playwright`, `lighthouse`.
- **`next.config.ts`:** add `output: 'export'` and `images: { unoptimized: true }`. The second is needed for `next/image` in a static export.

## Open questions for the owner

1. **LinkedIn URL.** FACTS.md says `linkedin.com/in/niranjan-p-n`, but `profile.ts` links to `linkedin.com/in/niranjan-p-n-1545a2290`. Which is live?
2. **Contact button.** Commit `8e30686` deliberately switched the contact button from mailto to Gmail compose. BUILD_PROMPT §9 asks for a mailto form, and S4 needs it to work without JS. Proposal: mailto as the default, plus a small "Open in Gmail" link. OK?
3. **Registered-design details.** The reference site gives Design No. 421785-002, registration on 1 Jul 2024, certification on 14 Aug 2024, the Designs Act 2000, co-inventors Vinoth P and Niranjan P.N, two mentors, and an airbag stored at the top centre of the backrest that inflates like a neck pillow. FACTS.md lists all of these as TODO, so none will be used unless you confirm them. If that description is right, the current FIG. 3 drawing is wrong, which is another reason to drop it.
4. **S10 background.** Our `--paper #f3f0e8` is nearly the same as his `#f4f1ea`. S10 passes because the accents differ, but this is the closest resemblance between the two sites. Keep the tokens as given?
5. **Hero document number.** The current hero shows "(10) No. NPN-2027-AIML". It is decorative, but a reader or the fact auditor could take it as an official number. Drop it, or replace it with "Sheet 1 of N"?

## Sources I could not access

None. The repo cloned and the live site fetched. Only `assets/og-image.png` and `assets/Vinoth-P-Resume.pdf` in his repo were not read, because they are binary and not needed.
