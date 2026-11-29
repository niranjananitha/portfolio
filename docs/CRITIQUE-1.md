# CRITIQUE-1 (A5 Critic, iteration 1)

Scope: the static build in `out/`, served locally and captured with headless Chromium at 1280px and 360px, plus `/?for=Acme%20Health&role=ML%20Engineer`. I also read the visible text and `out/index.html`. Scored against BUILD_PROMPT §1, §2.2 and §9, with DECISIONS.md applied. JS islands are not built yet, so their absence is not penalised (see "Not yet built").

## Scoring table

| Rule | Deduction | Evidence |
|---|---|---|
| §9 visual bans (13 items) | 0 | No gradients, glass, blobs, glows, emoji, icon circles, rounded or soft-shadow cards, skill bars, or stock 3D. Computed fonts are only Source Serif 4, IBM Plex Sans, JetBrains Mono and Kalam. Light theme only. The hero is left-aligned and has no gradient. |
| §9 writing bans: banned words | 0 | No hits for any banned word or phrase in the visible text. |
| §9 writing bans: more than 1 em dash per paragraph | 0 | There are 4 em dashes, one in each figure caption ("FIG. 1 — Why shortlist Niranjan?", and FIG. 2, 3 and 4). |
| §9 writing bans: rule-of-three adjectives | 0 | None found. |
| §9 writing bans: Title Case headings | 0 | Every H2 and H3 is in sentence case. "AI Automation Agent", "Aegis ClaimAssist" and "Aroganam Technologies" are proper nouns. |
| Human signal: specific numbers with context | 0 | "39 REST APIs in FastAPI, backed by MySQL", "12+ telemetry parameters across 20,000+ records", "75 pytest tests". |
| Human signal: first person, short plain sentences | 0 | "I write the FastAPI backend, the Next.js frontend and the XGBoost model, then use SHAP to show why it decided." |
| Human signal: at least one real opinion | **−5** | There isn't one anywhere. The nearest is the FIG. 1 lede, "If a shortlist were a model output, these are the features I'd point to", which is framing, not an opinion. No line says what he believes about ML, testing or explainability, or what he'd do differently. |
| Human signal: honest scope | 0 | MedEquip "Team project … My part was backend and ML engineer"; "It uses a synthetic dataset, not real claims"; "There is no OCR"; the negative "− CGPA 7.15" bar; "A course from Amazon Web Services, not the certification". |
| Human signal: asymmetric layouts | 0 | Hero is 2/3 + 1/3 with the INID `dl`; project 01 has its card beside FIG. 2; FIG. 1 is 800px with a margin note outside the frame. |
| Human signal: real app screenshots | 0 (owner TODO) | FACTS.md has none. Owner TODO: Aegis ClaimAssist portal and SHAP view, MedEquip dashboard. |
| Human signal: 1–2 true, slightly funny margin notes | 0 | "yes, it's a little biased" (FIG. 1) works. "that's what SHAP is for" (hero) is true but explains rather than amuses. |
| §1 30-second recruiter test | **−6** | First viewport at 1280: status line, H1, lede with the stack, CTAs, the INID roles and availability. **No project name, number, employer or hackathon appears above the fold.** The H1 is limited to about 530px, so it wraps to 4 lines and leaves a ~420px empty block top right (`#top` hero, right column above the `dl`). One scroll gets FIG. 1, whose bars are qualitative. A recruiter can tell "fresher, May 2027, FastAPI/Next.js/XGBoost", but the proof (39 APIs, 75 tests, Cognizant finalist, internship) only starts at about 1,900px. The full name appears only in the `dl`; the nav says "Niranjan". |
| §1 3-minute claim check | **−6** | Aegis and MedEquip trace to a repo, which is good. But: (a) claims 5, 8 and 9 and the FIG. 1 "Hackathon finalist" bar (`#history-cognizant-2026`) link to timeline rows that **restate the same sentence**, so the evidence is circular. INDUSTRI, Deloitte, AZ-900 and the registered design have no external proof such as a credential link, certificate or design record. (b) "Used in →" in §5 is grouped, not per skill, so it implies false links: Firebase sits under "MedEquip, Aegis ClaimAssist", AWS is "used in" a course, and Git/GitHub is listed against a cert. (c) "75 pytest tests" links to the card, not to the repo's `tests/` folder. |
| §2.2 reference identity | 0 | All 8 do-not-copy items are absent: no orange, none of his fonts, no hard-shadow buttons, no heading underline, no holo deck or stamps, no Three.js, monogram logo. Watch items (not deducted, because §6 and §8 require them): warm paper background, a mono kicker above the H2, a rotated handwritten note, and the "Ctrl K" and "30-sec summary" nav buttons. |
| Smell: inaccurate section copy | **−3** | The §2 lede says "Each one lists what I built and what is still missing." Only Aegis says what is missing (no OCR, synthetic data). MedEquip and AI Automation Agent list nothing missing, and no card has "What I'd do differently". |
| Smell: overlapping text in an SVG figure | **−3** | At 360px in FIG. 1 (`#fig1 svg`, narrow variant), the dashed connector lines run through the labels "Explainable ML in real code" (between "Explainable" and "ML") and "Tested code (75 py¦test tests)". |
| Smell: empty-looking areas | **−3** | The hero's top-right void at 1280 (above). |
| Smell: empty card | **−2** | `#project-ai-agent` is stretched to MedEquip's height, so about 60% of the card below "Repo: niranjananitha/Ai-Agent" is blank at 1280. |
| Smell: placeholder-looking figure | **−2** | FIG. 2 labels its nine boxes "Stage 1" to "Stage 9". That reads as template filler, and it uses the most vertical space of any figure on the page while saying less than its caption does. |
| Smell: dead affordance | **−2** | The hero says "Read the 30-sec summary · or press Ctrl K" and the nav says "Search Ctrl K", but Ctrl K does nothing (no JS yet). At 360 the "· or press Ctrl K" wraps onto its own line, starting with a stray dot, and "Ctrl K" means nothing on a phone. |
| Smell: repetition / filler | **−2** | The same five facts appear four times: card, claims, history, 30-sec summary. For example, "built a real-time credit risk system in 24 hours" appears in claim 8, the history row and the summary. The claims section is 9 rows of ~140px each, restating §2. |
| Smell: typographic rhythm | **−2** | (a) Inline mono evidence links make the line box taller, so lines with "Evidence: § …" or "See § …" have about 35px leading against 29px elsewhere (claims 1, 5 and 6; history rows "May 2026" and "2026 Cognizant"). The link also sits inline on some claims and on its own line on others. (b) In history rows the bold title runs into the body with no separator: "Full Stack Intern, Aroganam Technologies One month in Coimbatore", "Microsoft Certified: Azure Fundamentals (AZ-900) Microsoft." |
| **Total deductions** | **−36** | |

Other notes, not scored:
- The footer contents list shows "§ 7 First 90 days" as grey non-link text, and the body skips from § 6 to § 8 without `?for=`. That leaves a visible gap in the numbering.
- `/?for=…` renders the same as `/`: same text, same 12,156px height. This is expected until PersonalisationBanner exists, but nothing says "Prepared for Acme Health" without JS. A static export can't read the query, so that's fine. Just confirm the island adds it.
- In full-page captures the FIG. 4 image looks blank, because `loading="lazy"` hadn't fired yet. Scrolled into view, it loads fine (1280px wide, complete).
- The only console error is `/_vercel/insights/script.js` returning 404 on the local server, which is expected locally.

## Top 10 fixes (in order: broken > inaccurate > inaccessible > slow > ugly)

1. **Broken: dead Ctrl K affordance.** In the hero (`Read the 30-sec summary · or press Ctrl K`) and the nav "Search Ctrl K" link, render the `<kbd>Ctrl K</kbd>` hint only when the CommandPalette island has mounted: the island adds `data-kbd` to `<html>`, and `[data-kbd] .kbdHint{display:inline}` shows the hint. Also hide it under `(pointer: coarse)`. Without JS, the nav item should just read "Search" or "Ask" and keep `href="#ask"`. Move the "·" inside the hint span so it never starts a line on its own at 360.
2. **Broken: FIG. 1 label overlap at 360px.** In the narrow FIG. 1 SVG, either start each label at x ≥ (the bar's left edge + 4) so the dashed connectors run beside the text, or stop the connectors at the label baseline and resume below it. Simplest: give each `<text>` a paper-coloured `paint-order: stroke` halo (`stroke: var(--card); stroke-width: 4px`) so the dashes break under the text. Check this at 320, 360 and 414.
3. **Inaccurate: §2 lede.** Change "Each one lists what I built and what is still missing." to something true for every card, for example "Each one lists what I built and, where I know it, what is missing." Better: add a one-line "Not yet" row to MedEquip ("v2 details are not written up yet") and to the Agent ("What it automates is not documented here yet"), both of which FACTS supports as TODOs. Otherwise drop the clause.
4. **Inaccurate: §5 "Used in →" is grouped, not per skill.** In `content/skills.json` and the Materials render, attach "Used in" to each skill, for example `Firebase → Aroganam Technologies`, `SHAP → Aegis ClaimAssist`, `XGBoost → Aegis, MedEquip`. Drop the course and cert links from "Used in" for AWS and Azure, or label them "Studied in →". A reviewer will spot-check exactly this.
5. **Inaccurate/evidence: circular evidence links.** In claims 5, 8 and 9 and the FIG. 1 "Hackathon finalist" bar, point the evidence at the strongest artefact, not a restatement. Cognizant goes to `#project-medequip`, which has the repo. For INDUSTRI, AZ-900, Deloitte and the design, add `<!-- MISSING FACT: credential/certificate URL -->` and list them as owner TODOs (Microsoft Learn credential link, Forage certificate, design record). Until then, label these claims "(no public link yet)" so the 3-minute reviewer isn't sent round in a circle. Also link "75 pytest tests" to the repo's tests path if the owner confirms one exists.
6. **Inaccessible/hierarchy: run-on history titles.** In `Record.tsx`, put the title in its own block element, or add a visually hidden ". " after it, so screen readers and skimmers get "Full Stack Intern, Aroganam Technologies. One month in Coimbatore." Do the same for "(AZ-900) Microsoft."
7. **Ugly → 30-second test: put proof in the first viewport.** Widen the H1 measure to about 15–16ch, i.e. `max-width` near 760px at 1280, so it wraps to 3 lines. Move the INID `dl` up so it top-aligns with the H1 (`align-self:start` on the right column). Add one mono "proof line" under the lede, sourced from FACTS: "Aegis ClaimAssist: 39 REST APIs · 75 pytest tests · Cognizant Hackathon 2026 finalist (team)". That fills the empty top right and gives the recruiter a project, a number and a hackathon above the fold. Put the full name "Niranjan P N" in the nav lockup.
8. **Ugly: half-empty AI Automation Agent card.** In `Work.module.css`, stop the 2-up row stretching (`align-items:start`). Or make the Agent a compact full-width row below MedEquip (title · one line · stack · repo), which is honest about how little is known yet. Equal-height cards with one empty is a template tell.
9. **Ugly: FIG. 2 placeholder stages.** Ask the owner for the 9 stage names (add a FACTS TODO). Until they exist, draw the workflow as 9 small unlabeled nodes in one horizontal row with a single "9 stages, audit entry at each transition (22)" label. That roughly halves the figure's height and removes the "Stage 1…Stage 9" filler.
10. **Ugly: repetition and leading.** (a) Cut the duplicated restatements. The history rows for the internship and Cognizant already link to §3 and §2, so drop the repeated "My part was…" sentence there. Keep claims to one line each plus the link. (b) Set the evidence links to `line-height:1` and `vertical-align:baseline`, or put them on their own line every time (`display:block`), so the claims and history leading stays at 1.65 consistently. (c) Add one real opinion in first person where it is true, for example in the FIG. 1 lede or the Aegis "Problem" row. It has to come from the owner (CONTENT_NOTES), e.g. why he puts SHAP next to every score. Don't invent it: add it as an owner question.

## What works

- The concept carries. Kickers, "Sheet x of 9", numbered claims with dependent-claim indentation, reference numerals in exactly three figures, and figure captions in mono all read as a filing, not a template.
- The anti-AI rules are clean: no banned words or visuals, sentence-case headings and short sentences throughout.
- The honesty signals are strong and specific: the negative CGPA bar, "synthetic dataset, not real claims", "no OCR", "Team project … My part was", and "not the certification".
- "yes, it's a little biased" next to FIG. 1 is the right kind of margin note.
- The page is complete without JS, the mailto form works, and Gmail is a plain `<a>`. There are no broken in-page anchors, and FIG. 4 shows the owner's render with honest alt text.
- It is clearly distinct from the reference: cobalt instead of orange, the Source Serif 4 display face, the monogram, no shadows, no underline squiggles.

## Not yet built (iteration 1, not penalised)

- CommandPalette (Ctrl/Cmd+K). The hint is already advertised; see fix 1.
- SummaryModal. The 30-sec summary currently renders as a static block in §9 at `#summary`.
- AskTheFiling (BM25). Static question links and an "Email this question" fallback are present.
- ShapWaterfall interactivity: bar draw-in and click-to-scroll. The static SVG links already work.
- PersonalisationBanner ("Prepared for <Company>") and §7 First 90 days. The markup exists but is hidden; `/?for=` looks the same as `/`.
- GitHubPanel.
- Owner TODO: real screenshots of Aegis ClaimAssist and MedEquip, the FIG. 2 stage names, credential URLs, and "what I'd do differently" for each project.

SCORE: 64/100
