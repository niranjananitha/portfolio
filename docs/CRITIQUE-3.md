# CRITIQUE-3 (combined reviewer, iteration 3)

Scope: the static export in `out/`, served on port 4177 and captured with headless Chromium at 1280px and 360px, plus `/?for=Acme%20Health&role=ML%20Engineer`. I read visible text with JS off, plus alt, aria-label, meta, OG and JSON-LD. I drove the Ctrl+K palette ("shap", "what is aegis?", "work"), the summary dialog, Ask the filing ("cgpa") and the `?for=` section 7. Scored against BUILD_PROMPT §1, §2.2 and §9, with DECISIONS #9, #12, #13, #14, #15 and #16 applied. The server has been stopped.

## Scoring table

| Rule | Deduction | Evidence |
|---|---|---|
| §9 visual bans (13 items) | 0 | No gradients, glass, blobs, glows, emoji, icon circles, soft-shadow cards, skill bars or stock 3D. Light theme. Source Serif 4, IBM Plex Sans, JetBrains Mono, Kalam. |
| §9 writing bans: banned words | 0 | No hits in `content/*.json` or `content/notes/*.md` (grep) or in the page text. |
| §9 em dashes, rule-of-three adjectives, Title Case | 0 | One em dash per figure caption only. Headings are sentence case. |
| Human signal: numbers with context | 0 | 39 REST APIs, 75 pytest tests, "12+ telemetry parameters across 20,000+ records". |
| Human signal: first person, plain sentences | 0 | "Solo. I built the backend, the frontend, the ML model and the tests." |
| Human signal: a real opinion | 0 | "My view: a model score with no reason attached is hard to act on." Owner should confirm. |
| Human signal: honest scope | 0 | "Not yet on this page" row on all 3 cards, the "no OCR" line, the negative CGPA bar, "not the certification". |
| Human signal: asymmetric layout | 0 | Hero is 2/3 plus the INID list. FIG. 1 is 800px with its margin note outside the frame. |
| Human signal: margin notes | 0 | "that's what SHAP is for" and "yes, it's a little biased". Both are true and light. |
| Human signal: app screenshots | 0 (owner TODO) | None exist in FACTS. |
| §1 30-second recruiter test | **-2** | The proof line sits above the fold and the H1 is plain. But the proof line is still 13px mono and underlined, so it reads weaker than the lede. The internship (Aroganam, May 2026) and INDUSTRI only appear after a scroll or more. |
| §1 3-minute claim check | **-3** | Claims 8 and 9 link to their own history rows ("No public link yet"), which is honest but circular. Neither AZ-900 nor Deloitte has a credential link. "75 pytest tests" points to the card, not to the repo's `tests/`. The Python, SQL and React rows now show their basis line, which is a clear gain. |
| §2.2 reference identity | 0 | `--paper #f3f0e8` is kept by DECISIONS #9. Cobalt, serif display, monogram, no shadows, no underline, no holo deck, no stamps. |
| Layout: claims evidence wrap | **-1** | At 1280, claims 2, 3, 4, 7, 8 and 9 put "Evidence: § 2 Aegis ClaimAssist" on its own line, while 1, 5 and 6 sit inline. Claim 7 splits "§ 3 / Aroganam Technologies" across two lines. |
| Numbering gap | **-1** | Without `?for=`, the body goes § 6 to § 8. The h2 list confirms it. The footer Contents hides § 7 until `?for=` is set. |
| Repetition | **-1** | "75 pytest tests" appears in the hero proof line, FIG. 1, the card (twice), claim 4 and the summary. |
| **Total deductions** | **-8** | |

## CRITIQUE-2 items

| # | Item | Status |
|---|---|---|
| 1 | Palette cannot search | **Fixed.** "shap" returns the SHAP note. "what is aegis?" returns the Aegis note. "work" returns § 2 Work. |
| 2 | Ctrl K hint on phones | **Fixed.** At 360 the hero shows only "Read the 30-sec summary", and there is no stray dot. |
| 3 | "Used in" over-attribution | **Fixed.** React now points only at MedEquip, with a note. Python and SQL link with a visible basis line (DECISIONS #15). |
| 4 | Unregistered canonical URL | **Fixed.** DECISIONS #16 makes it deploy config. The local build shows `localhost:4173`, and Vercel sets the real value. |
| 5 | FIG. 2 text size and claim link wrap | **Half fixed.** No SVG text under 10px rendered. The claim evidence link still wraps, and it is inconsistent. |
| 6 | Slow | **n/a.** Plain HTML plus a small islands bundle. |
| 7 | Work row void | **Fixed.** Aegis is full-width. MedEquip and the Agent card sit side by side with no void. |
| 8 | Lift the 30-second proof | **Partly fixed.** The proof line is present but still small. There is no internship item. |
| 9 | Separate from the reference paper | **Closed by DECISIONS #9.** No deduction. |
| 10 | Section 7 numbering gap | **Not fixed.** The body still runs § 6 to § 8 without `?for=`. |

## Top fixes (broken > inaccurate > inaccessible > slow > ugly)

1. **Broken:** nothing found. The palette, Ask, FIG. 1 links, `?for=` and the summary dialog all work. There is no horizontal scroll at 360 (scrollWidth 360) or at 1280.
2. **Inaccurate:** nothing untraced. See FACT_AUDIT-3.
3. **Inaccessible:** nothing blocking. Optional: the hero proof line is 13px mono, so raise it to 15px or more in `Hero.module.css` (`.proof`).
4. **Slow:** nothing.
5. **Ugly, numbering:** without `?for=`, show a muted "§ 7 · First 90 days: add ?for=YourCompany" row, or renumber § 8 and § 9 as § 7 and § 8 (section kickers and "Sheet n of 9" in the components).
6. **Ugly, claims wrap:** in `Record.module.css`, make the claim evidence link `display: block` for every claim, or inline for every claim. Add `white-space: nowrap` to the "§ N" part.
7. **Ugly, 30-second:** add "Full Stack Intern, Aroganam (May 2026)" as a third proof line in `content/hero.json`, and drop the underline on the proof lines.
8. **Ugly, repetition:** cut "75 pytest tests" from one of the two mentions on the Aegis card (the stat strip and the RESULT row).

## What works

- The Filing concept holds: claims, sheet counters, drawings 1 to 4, INID block, prosecution history.
- The honest-scope rows and the negative CGPA bar read as a person, not a template.
- The palette now searches the 55 notes and the section list.
- `?for=` works: the "Prepared for: Acme Health · Role: ML Engineer" strip and "First 90 days at Acme Health" (labelled "A plan, not a record").
- The Work grid is tidy, and the summary dialog has 5 bullets and no CGPA.

## Owner TODOs

- Real screenshots: Aegis portals and SHAP view, MedEquip dashboard.
- Demo URLs, and "what I'd do differently" for each project.
- The 9 Aegis workflow stage names.
- What the AI Automation Agent automates, and your role in it.
- MedEquip v2 details.
- Credential links: AZ-900, the Forage certificate, the registered design number and record.
- A link to Aegis's `tests/` folder, if one exists.
- Confirm the hero opinion and the Aegis PROBLEM sentence.
- Whether you are open to internships before May 2027.
- The meaning of "NA".
- Set `SITE_URL` on Vercel, or add the custom domain, so canonical and OG URLs are right.

SCORE: 92/100
