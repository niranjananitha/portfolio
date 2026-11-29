# FACT AUDIT 3 (combined reviewer, built page)

Scope: `out/index.html`, served on port 4177 and read with headless Chromium. I read visible text with JS off, then `/?for=Acme%20Health&role=ML%20Engineer`, the palette, the summary dialog and Ask answers. Checked: visible text, alt, aria-label, title, meta, OG, JSON-LD and every `href`. For `content/notes/*.md` I grepped all 55 for numbers and unlisted tools, and read the cgpa, shap, aegis and missing-skills notes in full. The reference is `docs/FACTS.md` with DECISIONS #12 to #16.

Forbidden-content sweep (clean): no MedScholar, plant disease, 97.45%, MovieMind, SafeX or IEEE paper. "Patent" appears only in the question "Is the baby chair a patent?" and the "written as patent claims" concept line. AWS is labelled Course everywhere. CGPA 7.15 appears only in the Education row, the FIG. 1 bar and key, and the cgpa notes (DECISIONS #12). It is absent from the hero, the summary and the meta tags.

## A. Claim table

| # | Where | Claim as rendered | Trace | Verdict |
|---|---|---|---|---|
| 1 | Hero status, meta, JSON-LD | Open to Full Stack & ML Engineer roles, from May 2027; B.E. student in AI and ML, Coimbatore, graduating May 2027 | F:Identity, F:Education | OK |
| 2 | H1 | "I build full-stack apps whose machine learning can explain itself." | Owner's line (#14) | OK |
| 3 | Lede | FastAPI backend, Next.js frontend, XGBoost model, SHAP | F:Aegis (solo, #14) | OK |
| 4 | Lede | "My view: a model score with no reason attached is hard to act on." | Opinion | Owner to confirm |
| 5 | Proof line | 39 REST APIs, 75 pytest tests, SHAP-explained fraud scores; Cognizant 2026 finalist (team) | F:Aegis, F:MedEquip | OK |
| 6 | INID list | Niranjan P N; Full Stack Developer, ML/AI Engineer; full-time from May 2027; Coimbatore, Tamil Nadu, India. The numerals (72), (54), (45) are reference numerals, not data | F:Identity | OK |
| 7 | FIG. 1 | Six bars, "Average fresher" baseline, "Illustrative, not a trained model"; labels "Works across the full stack", "Industry internship" | F:Aegis, F:MedEquip, F:Experience, F:Education | OK (weights are illustrative and the page says so) |
| 8 | Aegis card | 2026; portals; 39 APIs in FastAPI + MySQL; 9-stage workflow with an audit entry at each transition; XGBoost 0 to 100; SHAP; no OCR; synthetic dataset; 75 tests; solo; stack; repo Claim-Processing | F:Aegis, #14 | OK |
| 9 | Aegis PROBLEM | "needs separate portals for clients, agents and managers. Its fraud-risk scores need a reason behind them." | Paraphrase plus opinion | Owner to confirm |
| 10 | FIG. 2 | Nine numbered nodes; "stage names not published here"; audit entry; XGBoost 0 to 100; SHAP | F:Aegis | OK |
| 11 | MedEquip card | 2026; 12+ parameters; 20,000+ records; XGBoost model from scratch; FastAPI; managed MySQL; later a hospital platform; team; finals; repo Cognizant-Project | F:MedEquip | OK |
| 12 | MedEquip PROBLEM | "use telemetry to tell which machines are likely to fail" | Paraphrase of predictive maintenance | OK |
| 13 | Agent card | 2025; browser automation agent; DeepSeek-R1 + Gemini API; repo Ai-Agent; no 97.45% | F:Agent | OK |
| 14 | Aroganam, FIG. 3 | May 2026, 1 month, Coimbatore; website in Next.js + Tailwind + Firebase; Arohive Student FRD (22 attributes, 11 areas, CRUD); frontend, backend, REST, DB | F:Experience | OK |
| 15 | Claims 1 to 9 | Each traces to F:Aegis, F:MedEquip, F:Experience or F:Achievements. Claims 8 and 9 say "No public link yet" | F:* | OK |
| 16 | History | Deloitte Jan 2026 (Forage); AZ-900 Jun 2025; AWS Course Feb 2025; Aug 2024 registered design, Govt. of India; B.E. Sep 2023 to May 2027, CGPA 7.15; INDUSTRI 24 hours | F:Achievements, F:Certifications, F:Education | OK |
| 17 | FIG. 4 | Owner render; caption states only F:Achievements; alt describes the image | F:Achievements, #3, #8 | OK |
| 18 | Materials: XGBoost, SHAP, TypeScript, FastAPI, MySQL, pytest, Next.js, Firebase, Tailwind, REST | Per-tool Used-in links | Stack lines in F:Aegis, F:MedEquip, F:Experience | OK |
| 19 | Materials: Python to Aegis, MedEquip | Basis line: "FastAPI, XGBoost and pytest are Python libraries" | F:Skills plus stacks (#15) | OK (visible basis) |
| 20 | Materials: SQL to Aegis, MedEquip | Basis line: "both projects run on MySQL" | F:Skills plus MySQL (#15) | OK (visible basis) |
| 21 | Materials: React to MedEquip | Note: MedEquip was a team build; my part was backend and model | F:MedEquip stack | OK |
| 22 | Materials: Git/GitHub to Aegis, MedEquip, Agent | "each project is a GitHub repo" | F:Links | OK |
| 23 | Azure "Certified", AWS "Course" | | F:Certifications | OK |
| 24 | Summary dialog | B.E., SKCT, May 2027; Aegis numbers; MedEquip finalist and part; Aroganam; INDUSTRI. No CGPA | F:* | OK |
| 25 | Section 7 (`?for=`) | "I plan to..."; "A plan, not a record" | Forward-looking, labelled | OK |
| 26 | Prepared-for strip | "Prepared for: Acme Health · Role: ML Engineer" | Query parameter | OK |
| 27 | Meta, OG, JSON-LD | Title, description, og:image:alt, jobTitle, address, alumniOf, sameAs | F:Identity, F:Links, F:Education | OK |
| 28 | Canonical, og:url, og:image, JSON-LD url, sitemap | `http://localhost:4173` in the local build | Deploy config (#16), not a claim | OK |
| 29 | GitHub panel (JS, live API) | Live repo count and latest push | Live data, labelled | Owner to confirm. Not static, not counted. |
| 30 | Ask notes (55) | Numbers in the notes are 2023 to 2027, 39, 75, 9, 24, 12+, 20,000+, 11, 22, 7.15 and 0-100. All are in FACTS. No unlisted tool is claimed as used. | F:* | OK |
| 31 | Footer, correspondence | "© 2026 Niranjan P N · Coimbatore"; "Built with Next.js and hand-written CSS. No templates." | F:Identity, build fact | OK |
| 32 | Layout counters | "Sheet n of 9", "Drawing n of 4", reference numerals 10 to 34 | Structural | OK |

## B. Evidence-link mismatches

1. Claims 8 and 9 link to `#history-industri-2026` and `#history-registered-design-2024`, which restate the claim. They are labelled "No public link yet". This is circular, not false.
2. "Tested code (75 pytest tests)" and claim 4 link to `#project-aegis`. The card has the number but no `tests/` link.
3. The AZ-900 and Deloitte rows have no credential link.
4. No other mismatches. React, Python and SQL now land on cards that show their basis or name the tool.

## C. Link targets (all match FACTS)

- `github.com/niranjananitha/Claim-Processing`, `/Cognizant-Project`, `/Ai-Agent` and `github.com/niranjananitha`.
- `linkedin.com/in/niranjan-p-n-1545a2290`.
- `leetcode.com/u/Niranjananitha/`.
- `mailto:` and the Gmail compose URL for `niranjanperumalsamy@gmail.com`.
- `/Niranjan_P_N.pdf`.
- Every in-page anchor resolves.

## D. Owner should confirm (opinions or soft phrasings, not UNTRACED)

- The hero opinion and the `why-explainable-ml` note.
- The Aegis PROBLEM sentence.
- "Industry internship" drawn as a positive FIG. 1 bar for a one-month internship.
- "Issued by Microsoft" (derivable from the credential name).
- `azure.md` "No project on this page runs on Azure" (a negative claim).
- `aws.md` "a course I finished" (FACTS gives only the course name and Feb 2025).
- The GitHub panel's live figures.
- The section 7 plans, written in the owner's voice.

## E. TODO facts correctly left out

Internships before May 2027; Aroganam live URL; Aegis demo, screenshots and stage names; MedEquip v2; what the Agent automates; MovieMind; SafeX; the IEEE paper; design number, co-inventors and legal type; the meaning of "NA".

UNTRACED: 0
