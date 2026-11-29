# FACT AUDIT 2 (combined reviewer, built page)

Scope: `out/index.html` (built 2026-11-29 19:58), served on port 4176 and read with headless Chromium. Text was pulled with JS off. I also read `/?for=Acme%20Health&role=ML%20Engineer` and the JS-rendered islands (palette, summary dialog, Ask answers, GitHub panel). Checked: visible text, alt, aria-label, title, meta description, OG and Twitter tags, JSON-LD, every `href`, and `content/notes/*.md`, which Ask the filing serves. The reference is `docs/FACTS.md` with DECISIONS #12, #13 and #14.

Forbidden-content sweep (all clean): no MedScholar, plant disease, 97.45%, MovieMind, SafeX or IEEE paper. "Patent" appears only in the concept line "written as patent claims" and in the question "Is the baby chair a patent?" (answered "No, it's a registered design"). AWS is labelled COURSE everywhere. There are no airbag-mechanism claims and no invented FIG. 2 stage names. CGPA 7.15 appears only in the Education row, the FIG. 1 bar and its key (and the `cgpa` and `fig1-negative-bar` notes), as DECISIONS #12 allows. It is absent from the hero, the lede, the summary and the meta tags.

## A. Claim table

| # | Where | Claim as rendered | Trace | Verdict |
|---|---|---|---|---|
| 1 | Hero status, meta, JSON-LD | Open to Full Stack & ML Engineer roles · from May 2027; B.E. student in AI and ML, Coimbatore, graduating May 2027 | F:Identity, F:Education | OK |
| 2 | Hero H1 (also meta, OG, JSON-LD) | "I build full-stack apps whose machine learning can explain itself." | Owner's own line (DECISIONS #14) | OK |
| 3 | Hero lede line 2 | "I write the FastAPI backend, the Next.js frontend and the XGBoost model, and use SHAP…" | F:Aegis (solo, #14) | OK |
| 4 | Hero lede line 2 | "My view: a model score with no reason attached is hard to act on." | Opinion | Owner to confirm |
| 5 | Hero proof line, FIG. 1 aria, card | 39 REST APIs, 75 pytest tests, SHAP-explained fraud scores; Cognizant finalist (team) | F:Aegis, F:MedEquip | OK |
| 6 | INID block | Niranjan P N; Full Stack Developer, ML/AI Engineer; Full-time from May 2027; Coimbatore, Tamil Nadu, India | F:Identity | OK |
| 7 | FIG. 1 | Bars: full stack, explainable ML, 75 pytest tests, hackathon finalist, industry internship, − CGPA 7.15; "Average fresher" baseline; "Illustrative, not a trained model" | F:Aegis, F:MedEquip, F:Experience, F:Education | OK. Bar weights are illustrative and the page says so. |
| 8 | Aegis card | 2026; portals; 39 APIs in FastAPI + MySQL; 9-stage workflow, audit entry at each transition; XGBoost 0–100; SHAP; no OCR; synthetic dataset; 75 tests; solo; stack; repo `Claim-Processing` | F:Aegis, #14 | OK |
| 9 | Aegis PROBLEM | "needs separate portals… Its fraud-risk scores need a reason behind them." | Paraphrase plus opinion | Owner to confirm |
| 10 | FIG. 2 + aria | Nine numbered nodes, "stage names not published here", XGBoost 0–100, SHAP explains each score | F:Aegis | OK. No invented names. |
| 11 | MedEquip card | 2026; 12+ telemetry parameters; 20,000+ records; XGBoost failure model from scratch; FastAPI; managed MySQL; later a hospital platform; team; finals; backend and ML engineer; stack; repo `Cognizant-Project` | F:MedEquip | OK |
| 12 | MedEquip PROBLEM | "use telemetry to tell which machines are likely to fail" | Paraphrase of "predictive maintenance … failure model" | OK |
| 13 | AI Agent card | 2025; browser automation agent; DeepSeek-R1 + Gemini API; repo `Ai-Agent`; no 97.45% | F:Agent | OK |
| 14 | Aroganam + FIG. 3 | May 2026, 1 month, Coimbatore; Full Stack Intern; website in Next.js + Tailwind + Firebase; Arohive Student FRD (22 attributes, 11 areas, full CRUD); frontend/backend/REST/DB | F:Experience | OK |
| 15 | Claims 1–9 | Claim 1 (FastAPI + MySQL backends, Next.js frontends, ML models) rests on F:Aegis. Claims 2–4 trace to F:Aegis. Claims 5–6 to F:MedEquip. Claim 7 to F:Experience. Claims 8–9 to F:Achievements ("No public link yet") | F:* | OK |
| 16 | History | Deloitte Jan 2026 (Forage); AZ-900 Jun 2025 (CERTIFICATION); AWS Feb 2025 (COURSE, "not the certification"); Aug 2024 registered industrial design, Govt. of India; B.E. Sep 2023 – May 2027, CGPA 7.15; INDUSTRI 24 hours | F:Achievements, F:Certifications, F:Education | OK |
| 17 | FIG. 4 | Owner render; caption states only F:Achievements; alt describes the image only | F:Achievements, #3, #8 | OK |
| 18 | Materials: XGBoost → Aegis, MedEquip; SHAP → Aegis; TypeScript → Aegis; FastAPI → Aegis, MedEquip; MySQL → Aegis, MedEquip; pytest → Aegis; Next.js → Aegis, Aroganam; Firebase, Tailwind → Aroganam; REST APIs → Aegis, Aroganam | per-tool Used-in | stack lines in F:Aegis, F:MedEquip, F:Experience | OK |
| 19 | Materials: **React → Aegis, Aroganam** | React is not in Aegis's stack (Next.js, TypeScript) or Aroganam's (Next.js, Tailwind, Firebase). FACTS lists React only under MedEquip, which the page omits | none | **UNTRACED** |
| 20 | Materials: **Python → Aegis, MedEquip** | Python is a skill in F:Skills but is in neither project's stack line | none | **UNTRACED** |
| 21 | Materials: **SQL → Aegis, MedEquip** | SQL is a skill in F:Skills but is in neither stack line (MySQL is) | none | **UNTRACED** |
| 22 | Materials: Git/GitHub → Aegis, MedEquip, Agent | Repos are on GitHub per F:Links | Derivable | OK (weak) |
| 23 | Azure "Certified →", AWS "Course →" | | F:Certifications | OK |
| 24 | Summary dialog (5 bullets) | B.E., SKCT, May 2027; Aegis numbers; MedEquip finalist and part; Aroganam; INDUSTRI. No CGPA | F:Education, F:Aegis, F:MedEquip, F:Experience, F:Achievements | OK |
| 25 | §7 (`?for=`) | "I plan to…", "A plan, not a record" | Forward-looking, labelled | OK |
| 26 | Prepared-for line | "Prepared for: Acme Health · Role: ML Engineer" | Query parameter | OK |
| 27 | Meta, OG, JSON-LD | Title, description, `og:image:alt`, jobTitle, address, alumniOf, sameAs | F:Identity, F:Links, F:Education | OK |
| 28 | **Canonical, `og:url`, `og:image`, JSON-LD `url`, sitemap** | `https://niranjan-p-n.vercel.app` | No domain in FACTS | **UNTRACED** |
| 29 | GitHub panel (JS, fetched on load) | "19 public, forks excluded", "Latest push 5 days ago · portfolio", language bar (JavaScript, Python, TypeScript, HTML, Other) | Live API data, labelled as such | Owner to confirm. Not in FACTS and not static, so not counted. |
| 30 | Ask notes (55) | Answers trace to FACTS (read all 55, including `registered-design-patent`, `aws`, `azure`, `cgpa`, `aegis-role`) | F:* | OK. See D for two soft phrasings. |
| 31 | Footer, correspondence | "© 2026 Niranjan P N · Coimbatore"; "Built with Next.js and hand-written CSS. No templates." | F:Identity, build fact | OK |

## B. Evidence-link mismatches

1. **React → `#project-aegis` and `#experience-aroganam`.** Neither card names React. (Next.js is built on React, but the page does not say so.) The card that does list React, `#project-medequip`, is not linked.
2. **Python and SQL → `#project-aegis`, `#project-medequip`.** Neither card names the tool. It is inferred from FastAPI, XGBoost and MySQL.
3. **Claims 8 and 9 → `#history-industri-2026` and `#history-registered-design-2024`.** These restate the claim. They are honestly marked "No public link yet", so this is circular, not false.
4. **"Tested code (75 pytest tests)" and claim 4 → `#project-aegis`.** The card has the number, but no `tests/` link to prove it.
5. **Hero proof line → `#project-medequip`** ("Cognizant Hackathon 2026 finalist (team)"). OK. It lands on the card, which has the repo.

## C. Link targets (all match FACTS)

- `github.com/niranjananitha/Claim-Processing`, `/Cognizant-Project` and `/Ai-Agent` match F:Aegis, F:MedEquip and F:Agent.
- `github.com/niranjananitha` matches.
- `linkedin.com/in/niranjan-p-n-1545a2290` matches (nav, contact, JSON-LD, palette).
- `leetcode.com/u/Niranjananitha/` matches.
- `mailto:niranjanperumalsamy@gmail.com` and the Gmail compose URL (`to=niranjanperumalsamy@gmail.com`) match.
- `/Niranjan_P_N.pdf` matches F:Links and exists in `out/`.
- Every in-page anchor used (`#project-aegis`, `#project-medequip`, `#project-ai-agent`, `#experience-aroganam`, `#history-*`, `#summary`, `#ask`, `#contact`) resolves.

## D. Owner should confirm (opinions or soft phrasings, not UNTRACED)

- The hero opinion "My view: …", and the `why-explainable-ml` note: "If an agent sees a high fraud score, they should see why."
- The Aegis PROBLEM sentence ("fraud-risk scores need a reason behind them").
- "Industry internship" is drawn as a positive bar in FIG. 1. This is framing, since the internship lasted one month.
- `azure.md`: "I passed … (AZ-900)" and "No project on this page runs on Azure." FACTS only says "Certified". The second sentence is a negative claim.
- `aws.md`: "a course I finished in February 2025". FACTS says only "AWS Cloud Practitioner Essentials, Feb 2025".
- The history row "Issued by Microsoft" (derivable from the credential name).
- The GitHub panel's live figures ("19 public…").
- The §7 plans are written in the owner's voice. They are labelled "a plan, not a record".

## E. TODO facts correctly left out

- Internships before May 2027; Aroganam live URL; Aegis demo, screenshots and workflow stage names.
- MedEquip v2; what the Agent automates; MovieMind; SafeX; the IEEE paper.
- Design number, co-inventors and legal type; the meaning of "NA".
- Each is stated on the page as "not on this page yet", or is absent.

UNTRACED: 4
