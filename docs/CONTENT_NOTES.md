# Content notes (A2)

Written by A2 Content on 2026-11-29. Source: `docs/FACTS.md` only. Content lives in `/content/*.json` and `/content/notes/*.md` (55 notes).

## TODO facts I skipped

| Fact (FACTS.md) | Where it would go | What the content does instead |
|---|---|---|
| Internships before May 2027 | hero, contact | Left out. Note `internships-before-2027` says "not on the page yet, email me". |
| Logo meaning ("NA") | footer, about | Left out entirely. |
| Aroganam website live URL | experience | `missing` on `experience-aroganam`. Note `internship-website` says the URL isn't listed. |
| Aegis demo URL | projects | `missing` on `project-aegis`. Note `aegis-demo` points to the repo and email. |
| Aegis screenshots | projects | `missing` on `project-aegis`. |
| Aegis "what I'd do differently" | projects | `missing`. Note `aegis-differently` says it isn't written up yet. |
| Aegis: my role (solo or team) | projects | Not in FACTS, so the "My role" field is omitted and listed in `missing`. Note `aegis-role` says so. Claims describe what Aegis has, not who wrote each part. |
| MedEquip v2 details | projects | Only "later extended into a hospital equipment platform" is shown. `missing` lists v2 details. |
| MedEquip demo URL, screenshots, "what I'd do differently" | projects | Not in FACTS. Listed in `missing`. |
| AI Automation Agent: what it automates | projects | No "Problem" or "Result" field. Note `ai-agent-what` says it isn't on the page yet. |
| AI Automation Agent: role, result, demo, screenshots, "what I'd do differently" | projects | Not in FACTS. Listed in `missing`. "97.45% confidence" is not used anywhere. |
| MovieMind live link | projects | Project left out (in `projects.json` → `excluded`). Vercel skill cut with it. |
| SafeX "My part" | projects | Project left out entirely. No note mentions it. |
| IEEE paper status, venue, co-authors | history | Left out entirely. No note mentions it. |
| Registered design: number, co-inventors, legal type | history | `missing` on `history-registered-design-2024`. Always "registered design", never "patent". Note `registered-design-details` says email me. |
| INDUSTRI AI Hackathon: team or solo, my part, result | history | Not TODO in FACTS but not stated either. Shown only as "built a real-time credit risk system in 24 hours". Listed in `missing`. |
| Hackathon months | history | FACTS gives only "2026", so the date shows the year only. |

Other choices:
- CGPA 7.15 appears only in the education entry (`history-education-skct`), the FIG. 1 negative bar, and the two CGPA notes. It is not in the hero or the summary.
- Hero INID "(10) No. NPN-2027-AIML" is gone (DECISIONS #10). The hero `sheet` is "Sheet 1 of N"; the builder fills N.
- Registered-design alt text describes only what the render shows. It makes no claim about how the airbag works.
- The image path is `/images/registered-design-baby-chair.jpeg`. The builder must copy `docs/assets/registered-design-baby-chair.jpeg` there.

## Skills I cut

Rule: a skill stays only if FACTS ties it to a shown project, the internship, or a cert/course entry.

| Skill | Reason |
|---|---|
| TensorFlow | No project, internship or course on the page uses it. |
| Keras | Same. |
| scikit-learn | Not in any project stack in FACTS. |
| CNNs | Only in the excluded plant disease project. |
| Transfer learning | Same. |
| YOLOv8 | Only in SafeX and the research paper, both left out. |
| JavaScript | No project names it. TypeScript covers Aegis. |
| Java | No supporting project. |
| Flask | No project uses it. Both backends are FastAPI. |
| SQLAlchemy | Not in any project stack. |
| Alembic | Not in any project stack. |
| JWT auth | Not in FACTS for any project (the old Aegis JWT claim was dropped). |
| SQLite | Every project uses MySQL. |
| Pandas, NumPy, Matplotlib | Not in any project stack. |
| Vercel | Only in MovieMind, which is left out. |
| Postman | No supporting project. |
| Google Colab | No supporting project. |

Kept with an indirect link (recorded as `basis` in `skills.json`):
- Python → Aegis, MedEquip (FastAPI, XGBoost and pytest are Python).
- SQL → Aegis, MedEquip (both use MySQL).
- Git/GitHub → all three projects (each is a GitHub repo).
- Azure → AZ-900 entry. AWS → the AWS course entry.

The whole "Computer vision" group is dropped because none of its items survived.

## Margin notes (one per section at most)

| Section | Note | Basis |
|---|---|---|
| Hero | "that's what SHAP is for" | Kept from the current site. |
| FIG. 1 | "yes, it's a little biased" (on the CGPA bar) | Kept from the current site. |
| Work (Aegis card) | "39 APIs, 75 tests, 0 OCR" | FACTS: 39 APIs, 75 tests, no OCR. |
| Experience | "one month, one website, one 11-area FRD" | FACTS: 1 month, company website, 11 feature areas. |
| Claims | "claim 9 is the only one with a cushion" | Claim 9 is the baby chair; the render shows a cushion. |
| Materials | "I cut every tool I couldn't link to something here" | True of this content pass. |
| History | "a registered design, not a patent" | FACTS wording rule. |

## For the builder
- Every cross-reference resolves: claims → `evidence`, FIG. 1 bars → `anchor`, skills → `usedIn`, history → `link`, notes → `sources`. Valid targets are section ids in `site.json` plus project, experience, history, claim, bar, group and skill ids.
- `projects[].missing` lists fields to leave out and mark with `<!-- MISSING FACT: ... -->`.
- `ninety-days.json` → `roleMatch` maps the `?role=` text to a variant; `defaultVariant` is `fullstack`.
