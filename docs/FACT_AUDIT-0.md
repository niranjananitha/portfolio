# Fact audit, iteration 0 (content, before build)

Source of truth: docs/FACTS.md (line numbers below refer to it). Also read: docs/DECISIONS.md, docs/BUILD_PROMPT.md §2 (hard rules) and §7.
Scope: content/*.json and content/notes/*.md. `missing` / `excluded` arrays are treated as internal MISSING FACT markers, not visible claims.

FACTS lines: L5 identity · L7 links · L9 education · L11 experience · L14 Aegis · L15 MedEquip · L16 AI Agent · L17 MovieMind · L18 SafeX · L20 research · L22 achievements · L24 certifications · L26 skills · L30 excluded.

## Supported (spot list, all traced)

| file | item | claim | FACTS line | fix |
|---|---|---|---|---|
| hero.json, site.json | status, inid, lede | Full Stack / ML roles, full-time May 2027, Coimbatore, B.E. AI/ML graduating May 2027, FastAPI/Next.js/XGBoost/SHAP | L5, L9, L14, L15 | none |
| hero.json | note | "that's what SHAP is for" | L14 (SHAP explains each score) | none |
| summary.json | 5 bullets | education, Aegis 39/9/75, MedEquip finalist + part, Aroganam May 2026, INDUSTRI 24 h real-time | L9, L14, L15, L11, L22 | none |
| site.json | links, email, resume | GitHub, LinkedIn (-1545a2290), LeetCode, email, /Niranjan_P_N.pdf | L7, DECISIONS 2, 6 | none |
| claims.json | claims 1–3, 5–9 | stack, 39 APIs, 9 stages audited, 0–100 XGBoost on synthetic data, SHAP, Cognizant finals (team), MedEquip part, Aroganam site + FRD, INDUSTRI, registered design | L14, L15, L11, L22 | none |
| claims.json | note | "claim 9 is the only one with a cushion" | L22 (airbag); render shows the cushion | none |
| experience.json | entry, figures, note | May 2026, 1 month, Next.js/Tailwind/Firebase, 22 attributes, 11 areas, full CRUD | L11 | none |
| projects.json | Aegis built, stack, figures, note | portals, 39 APIs, 9-stage audit, 0–100, SHAP, no OCR, stack | L14 | none |
| projects.json | MedEquip | team, Cognizant 2026 finals, backend/ML role, XGBoost from scratch, FastAPI, MySQL, 12+ / 20,000+, later hospital platform | L15 | none |
| projects.json | AI Agent | 2025, browser automation, DeepSeek-R1 + Gemini, no 97.45% | L16 | none |
| history.json | all entries | dates and kinds; AWS labelled Course; registered design (not patent); CGPA only in education entry | L9, L11, L15, L22, L24 | none |
| skills.json | groups / usedIn | every kept skill is in L26 and links to a project, internship or cert | L26, L14, L15, L11, L24 | none |
| contact.json, ask.json | copy | roles, date, email, Gmail link | L5, L7, DECISIONS 7 | none |
| ninety-days.json | plans | phrased as intentions ("I plan", "I want", "I'd"); intro says "A plan, not a record" | n/a (plans) | none |
| notes (35 others) | answers | each restates L5–L24 content or says the item is not on the page yet | L5–L24 | none |

## Untraced or contradicting

| # | file | item | claim | FACTS line | fix |
|---|---|---|---|---|---|
| 1 | fig1.json | bar-cgpa label + evidence | "CGPA 7.15" shown in FIG. 1 | CONTRADICTS L9 (CGPA in Education entry only) | label "CGPA"; evidence points to the education entry, no number |
| 2 | fig1.json | bar-full-stack label | "Ships full-stack end to end" implies solo end-to-end build; Aegis role is TODO | UNTRACED (L14 has no role) | "Works across the full stack" |
| 3 | fig1.json | bar-tested-backend | "75 pytest tests cover the Aegis ClaimAssist backend" (coverage claim) | UNTRACED (L14 says only "75 pytest tests") | label "Tested code (75 pytest tests)"; evidence "Aegis ClaimAssist has 75 pytest tests." |
| 4 | claims.json | claim-4 | "75 pytest tests cover the backend" | UNTRACED (L14) | "wherein the project has 75 pytest tests." |
| 5 | projects.json | Aegis result | "75 pytest tests cover the backend" | UNTRACED (L14) | "It has 75 pytest tests." |
| 6 | projects.json | Aegis result | "The model is trained on a synthetic dataset" | UNTRACED (L14 says "synthetic dataset", not what it trains) | "It uses a synthetic dataset, not real claims." |
| 7 | notes/aegis-tests.md | answer | "The backend has 75 pytest tests" | UNTRACED (L14) | "Aegis ClaimAssist has 75 pytest tests." |
| 8 | notes/testing.md | answer | "The Aegis ClaimAssist backend has 75 tests" | UNTRACED (L14) | "Aegis ClaimAssist has 75 pytest tests." |
| 9 | notes/aegis-data.md | answer | "The model is trained on a synthetic dataset" | UNTRACED (L14) | "It uses a synthetic dataset, not real claims." |
| 10 | skills.json | cut: CNNs | reason names the plant disease project | CONTRADICTS L30 (excluded, must not appear) | generic reason, no project named |
| 11 | skills.json | cut: Transfer learning | reason names the plant disease project, and claims it used transfer learning | CONTRADICTS L30; UNTRACED | generic reason |
| 12 | skills.json | cut: JWT auth | "The old Aegis JWT claim was dropped" implies Aegis had JWT | UNTRACED (L14 stack has no JWT) | "Not in FACTS for any project." |
| 13 | notes/frontend-stack.md | answer | "React in MedEquip" as a frontend tool I use; my MedEquip part was backend/ML | UNTRACED role (L15) | says MedEquip's stack includes React, but my part was backend and ML |
| 14 | notes/llms.md | answer | LLMs "drive a browser" (mechanism) | UNTRACED (L16: what it automates is TODO) | "It's a browser automation agent that uses DeepSeek-R1 and the Gemini API." |
| 15 | notes/hackathons.md | answer | "Two in 2026" as my total hackathon count | UNTRACED (L22 lists two, not a total) | "Two are on this page, both in 2026." |
| 16 | notes/shap.md | answer | FIG. 1 uses "the same waterfall shape" as Aegis (implies Aegis shows waterfalls) | UNTRACED (L14 says only SHAP explains each score) | "borrows the SHAP waterfall shape" |
| 17 | notes/why-explainable-ml.md | answer | "That's why Aegis pairs each score..." (implied motive/causation) | UNTRACED | "In Aegis, each score comes with a SHAP explanation." (opinion kept) |
| 18 | notes/why-shortlist.md | answer | "I build the whole app" next to Aegis implies a solo build | UNTRACED (L14 role TODO; aegis-role.md says role not on page) | "I work across the backend, the frontend and the model." |
| 19 | notes/cgpa.md | answer | "My CGPA is 7.15" outside the Education entry | CONTRADICTS L9 | points to the education entry in the record section |
| 20 | notes/fig1-negative-bar.md | answer | "My CGPA is 7.15" outside the Education entry | CONTRADICTS L9 | "I showed my CGPA as a small negative bar." |

Checked and clean: no "97.45%", no MedScholar, no "patent" for the design (only "not a patent"), AWS always "course", no MovieMind/SafeX/research-paper copy, "real-time" appears only for the INDUSTRI system (L22). Margin notes in hero, claims, experience, projects, history, fig1 and skills are literally true.

UNTRACED: 20

## After fixes

All 20 rows above were edited in place, using only wording already in FACTS. No ids changed, so every `evidence`, `anchor`, `usedIn`, `link` and `sources` reference still resolves. All JSON files parse. Rewritten sentences are first person where they speak for me, 22 words or fewer, with no banned words.

Residual notes (not counted, not visible copy): note frontmatter keywords "7.15" in cgpa.md and fig1-negative-bar.md are search terms only. They should stay out of rendered output. Hero lede "I write the FastAPI backend, the Next.js frontend and the XGBoost model" is supported across L11, L14 and L15 as a general description, not a solo claim for one project.

Re-check after fixes: 0 untraced or contradicting claims found across content/*.json and content/notes/*.md.

UNTRACED: 0
