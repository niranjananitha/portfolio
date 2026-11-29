# CRITIQUE-2 (combined reviewer, iteration 2)

Scope: the static export in `out/` (index.html built 2026-11-29 19:58), served on port 4176 and captured with headless Chromium at 1280px and 360px, plus `/?for=Acme%20Health&role=ML%20Engineer`. I also checked visible text with JS off, alt/aria/meta/OG/JSON-LD, the command palette, the summary dialog, Ask the filing and FIG. 1 click-through. Scored against BUILD_PROMPT §1, §2.2 and §9, with DECISIONS #12, #13 and #14 applied. The server has been stopped.

## Scoring table

| Rule | Deduction | Evidence |
|---|---|---|
| §9 visual bans (13 items) | 0 | No gradients, glass, blobs, glows, emoji, icon circles, soft-shadow cards, skill bars, stock 3D or fake mockups. Light theme. Fonts are Source Serif 4, IBM Plex Sans, JetBrains Mono and Kalam. |
| §9 writing bans: banned words | 0 | Zero hits across the page text, `content/*.json` and `content/notes/*.md`. |
| §9 writing bans: em dashes, rule-of-three adjectives, Title Case headings | 0 | 4 em dashes in total, one per figure caption ("FIG. 1 — Why shortlist Niranjan?"). Headings are sentence case. |
| Human signal: numbers with context | 0 | "39 REST APIs in FastAPI, backed by MySQL", "12+ telemetry parameters across 20,000+ records", "75 pytest tests". |
| Human signal: first person | 0 | "Solo. I built the backend, the frontend, the ML model and the tests." |
| Human signal: a real opinion | 0 | Hero: "My view: a model score with no reason attached is hard to act on." CRITIQUE-1 fix 10c is done. Owner should confirm (see TODOs). |
| Human signal: honest scope | 0 | "NOT YET ON THIS PAGE" row on all 3 cards, "There is no OCR", "synthetic dataset, not real claims", the negative "CGPA 7.15" bar, "not the certification", "No public link yet". |
| Human signal: asymmetric layout | 0 | Hero is 2/3 + INID `dl`. FIG. 1 is 800px with a margin note outside the frame. Project 01 has FIG. 2 beside it. |
| Human signal: margin notes | 0 | "that's what SHAP is for" and "yes, it's a little biased". Both are true and light. |
| Human signal: app screenshots | 0 (owner TODO) | FACTS has none. See Owner TODOs. |
| §1 30-second recruiter test | **−2** | The proof line now sits above the fold: "Aegis ClaimAssist: 39 REST APIs, 75 pytest tests, SHAP-explained fraud scores / Cognizant Hackathon 2026 finalist (team)". The H1 is 3 lines, the INID `dl` is top-aligned, and the full name is in the nav. The internship (Aroganam, May 2026) and INDUSTRI appear only after a scroll or two. The proof line is 13px mono, so it reads weaker than the lede. After one scroll, FIG. 1 is still qualitative. |
| §1 3-minute claim check | **−4** | (a) Claims 8 and 9, the AZ-900 row and the Deloitte row have no external proof. They are labelled "No public link yet", which is honest, but claim 8/9 → `#history-industri-2026` / `#history-registered-design-2024` just restate the claim. (b) "75 pytest tests" links to the card, not to the repo's `tests/` folder. (c) The "Used in" rows for Python, SQL and React claim places FACTS does not list (see FACT_AUDIT-2), so a reviewer who follows them lands on a card that never names the tool. (d) Claim 1 → `#project-aegis` now backs the claim (solo, DECISIONS #14). |
| §2.2 reference identity | **−2** | No orange, none of his fonts, no hard shadows, no underline, no holo deck or stamps, no Three.js, monogram logo. But `--paper #f3f0e8` (styles/tokens.css) against his `#f4f1ea` is almost identical, as is the cream-with-grid look. The cobalt accent and the serif keep it distinct, but a side-by-side first impression shares a base. Consider a cooler or greener paper (about `#eef0ea`) to widen the gap. |
| Layout: empty void | **−3** | At 1280, below `#project-ai-agent` there is a ~490px empty block beside MedEquip's card (Work 2-up row, `Work.module.css`). The stretch is fixed, but the row still reads as unbalanced. |
| Dead control: palette search | **−3** | The Ctrl+K palette placeholder says "Jump to a section, or ask a question…". Typing "shap" or "aws" returns "NO MATCH" and only "Ask by email", although the Ask box answers both from the 55-note index (`#ask-q` "shap" → "How do you use SHAP?"). The palette does not use the notes index. |
| Dead-ish control: Ctrl K hint on touch | **−2** | At 360, the hero shows "· or press Ctrl K" with a stray leading dot on its own line. CRITIQUE-1 fix 1 only half landed: the hint is gated on JS but not on `(pointer: coarse)`. |
| Type: FIG. 2 label size | **−1** | The FIG. 2 SVG text ("Fraud-risk score", "SHAP explains each score") renders at about 8px at 1280. |
| Type: claim evidence wrap | **−1** | In claims 2, 3, 4, 7, 8 and 9, the `Evidence: § 2` link breaks across lines and leaves "Aegis ClaimAssist" alone on its own line in mono. |
| Numbering gap | **−1** | The body goes § 6 → § 8 when `?for=` is absent. The footer Contents does the same. |
| Repetition | **−1** | "75 pytest tests" appears in the hero proof line, FIG. 1, the card (twice), claim 4 and the summary. |
| **Total deductions** | **−20** | |

## CRITIQUE-1 items

| # | Item | Status |
|---|---|---|
| 1 | Dead Ctrl K affordance | **Partly fixed.** The palette works, and the hero and nav hints are JS-gated (the no-JS text has none). Not fixed: the hint still shows on a phone, with a stray "·" line start at 360. |
| 2 | FIG. 1 label overlap at 360 | **Fixed.** Labels sit above the bars and no connectors cross text. |
| 3 | §2 lede inaccurate | **Fixed.** "Each one lists what I built and what is not on this page yet", and every card has a "Not yet on this page" row. |
| 4 | "Used in" grouped, not per skill | **Fixed in form** (per tool). Python, SQL and React links are over-attributed (FACT_AUDIT-2). Azure and AWS now read "Certified" and "Course". |
| 5 | Circular evidence | **Mostly fixed.** Cognizant → `#project-medequip`. INDUSTRI, design, AZ-900 and Deloitte say "No public link yet" or have no link. Still no credential URLs. |
| 6 | Run-on history titles | **Fixed.** Title, a colon, then body. |
| 7 | Proof in the first viewport | **Fixed.** The proof line is in, the H1 is 3 lines, and the `dl` is top-aligned. |
| 8 | Half-empty Agent card | **Partly fixed.** The card is compact, but the void below it remains (above). |
| 9 | FIG. 2 "Stage 1…9" placeholders | **Fixed.** Nine numbered nodes and an honest caption. |
| 10 | Repetition, leading, opinion | **Mostly fixed.** The opinion is added and evidence links are on one line. The claim-link wrap and the "75 tests" repeats remain. |

## Top fixes (broken > inaccurate > inaccessible > slow > ugly)

1. **Broken: palette cannot search.** In `src/islands/CommandPalette.ts`, when the query matches no command, call the AskTheFiling BM25 ranker over `ask-index.*.json`. List the top 3 notes as results that scroll to their source section. Keep "Ask by email" as the last row.
2. **Broken: Ctrl K hint on phones.** In the hero `.kbdHint`, hide it under `@media (pointer: coarse), (max-width: 640px)` and move the "·" inside the same span (`src/components/Hero.module.css`).
3. **Inaccurate: "Used in" over-attribution.** In `content/skills.json`, remove React → Aegis and Aroganam (add React → MedEquip, which FACTS lists). Remove Python and SQL rows, or add "Python" and "SQL" to project stacks only after the owner confirms.
4. **Inaccurate: unregistered canonical URL.** `https://niranjan-p-n.vercel.app` in `layout.tsx`, `sitemap.ts` and JSON-LD is not in FACTS. Replace it with the real domain, or drop `og:url`, the canonical and the JSON-LD `url` until one exists.
5. **Inaccessible: FIG. 2 text and claim links.** Raise the SVG text to about 11px equivalent at 1280 (`Fig2` viewBox or font-size). Give the "§ 2" part of the claim evidence link `white-space: nowrap`, or put the link on its own line every time.
6. **Slow:** nothing to fix. The page is plain HTML plus one 18 KB islands bundle. The only console error is the expected local `/_vercel/insights/script.js` 404.
7. **Ugly: Work row void.** At 1100px and wider, make the Agent card full-width and compact (title, one line, stack, repo, Not yet), or place it in the free slot. In `Work.module.css`, end the grid after MedEquip.
8. **Ugly: lift the 30-second proof.** Make the hero proof line 15–16px in body font with the numbers in mono. Add "Full Stack Intern, Aroganam (May 2026)" as a third proof item.
9. **Ugly: separate from the reference.** Move `--paper` away from `#f3f0e8`, as above.
10. **Ugly: § 7 gap.** Without `?for=`, renumber § 8 and § 9 as § 7 and § 8, or add a muted "§ 7 · First 90 days: add ?for=YourCompany to the URL" line.

## What works

- The Filing concept holds. Claims, sheet counters, figure numerals and the INID block read as a filing, not a template.
- The honest-scope signals are strong: every card ends with what is not on the page.
- Personalisation works: "Prepared for: Acme Health · Role: ML Engineer" and §7 "First 90 days at Acme Health" (ML variant) render with JS on.
- Ask the filing works. "What did you build at the hackathon?" returns the IIT Madras note and a "Related" line.
- The summary dialog is clean: 5 bullets, a Download resume button, and no CGPA.
- FIG. 1 bars link to evidence, and a click lands on `#project-aegis`.
- There is no horizontal scroll at 360 or 1280.

## Owner TODOs

- Real screenshots: Aegis portal and SHAP view, MedEquip dashboard (not deducted).
- Demo URLs, and "what I'd do differently" for Aegis, MedEquip and the Agent.
- The 9 Aegis workflow stage names.
- What the AI Automation Agent automates, and your role in it.
- MedEquip v2 details.
- Credential links: AZ-900 on Microsoft Learn, the Forage certificate, the registered design record and number.
- A link to Aegis's `tests/` folder, if one exists.
- Confirm the hero opinion ("My view: a model score with no reason attached is hard to act on") and the `why-explainable-ml` note.
- The production domain.
- Whether you are open to internships before May 2027.
- The meaning of "NA".

SCORE: 80/100
