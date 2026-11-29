# FACT AUDIT 1 (A6, built page)

**Scope:** `out/index.html` as built (timestamp 2026-11-29 00:32). Text was pulled with headless Chromium on port 4175:
- `/` with JS off
- `/?for=Acme%20Health&role=ML%20Engineer` with JS on

The audit covers visible text, alt text, aria-labels, the title, meta description, OG/Twitter tags, JSON-LD, every `href`, and both images (`og.png`, the registered-design render). It checks everything against `docs/FACTS.md` (abbreviated F:<line>) and `docs/DECISIONS.md`.

> **Build-state warning (read first):** the two runs returned identical text.
> - `?for=` renders no "Prepared for …" line and no §7 First 90 days section. There is no `Prepared for` / `for=` handling anywhere in `src/`.
> - `out/index.html` still ships the Next runtime chunks and no island bundle, so the DECISIONS #13 post-export step was not run.
> - None of the `content/notes/*.md` text is in `out/`, so "Ask the filing" cannot search anything in this build.
>
> Rebuild and post-export before the next audit. I also read the Ask notes from source and list them separately (section D).

## A. Claim table

| # | Location / selector | Claim (as rendered) | FACTS line or UNTRACED | Suggested fix |
|---|---|---|---|---|
| 1 | Hero lede, line 2 (`#top` p) | "I write the FastAPI backend, the Next.js frontend and the XGBoost model, then use SHAP to show why it decided." | **UNTRACED.** Implies Niranjan built the whole Aegis stack himself, but his Aegis role is TODO. The only project where FACTS gives him the XGBoost model and FastAPI backend is MedEquip (F:15), and that project's frontend was React, not his part. | Restate it with traced facts only, e.g. "Backend and ML engineer on a Cognizant Hackathon finalist team; full-stack intern at Aroganam." Or use project-level wording ("Aegis ClaimAssist: FastAPI, Next.js, XGBoost, SHAP") with no first-person verb. |
| 2 | Hero H1, plus meta description, og:description, twitter:description, og:image:alt, JSON-LD `description` | "I build full-stack apps whose machine learning can explain itself." | **UNTRACED.** Plural "apps": only Aegis uses SHAP (F:14), and Niranjan's role there is TODO. MedEquip has no SHAP in FACTS. | Use positioning that doesn't assert authorship or a plural, e.g. "Full-stack development and explainable ML." Or keep the line and add a MISSING FACT for the Aegis role until it is confirmed. |
| 3 | `#project-aegis` field label "WHAT I BUILT" | The first-person heading over all five Aegis bullets | **UNTRACED.** Aegis role is TODO (F:14), and the page's own comment says "my role (solo or team)". | Rename it "What it does" / "The system" until the role is filled in. The bullets themselves trace to F:14. |
| 4 | `#claims` claim 1 | "A full-stack engineer who builds FastAPI and MySQL backends, Next.js and React frontends, and the ML models between them. Evidence: § 2 Aegis ClaimAssist" | **UNTRACED.** Personal authorship rests on Aegis, where the role is TODO. "React" is not in the Aegis stack (F:14), and React in MedEquip was not his part (F:15). Claims 2–4 depend on claim 1, so they carry the same implied authorship, although their project facts trace to F:14. | Re-base it on F:11 ("worked across frontend, backend, REST API integration and database design" at Aroganam) plus F:15 (MedEquip backend + ML), with evidence pointing to `#experience-aroganam` and `#project-medequip`. Drop "React frontends". |
| 5 | `#work` intro | "Each one lists what I built and what is still missing." | **UNTRACED / false about the page.** No card shows what is missing. The gaps exist only as HTML comments. | Delete "and what is still missing", or render a visible "Not yet on this page: demo, screenshots…" line per card. |
| 6 | Hero status line | "Open to Full Stack & ML Engineer roles · from May 2027" | F:5 | n/a |
| 7 | Hero lede, line 1; meta/OG | "B.E. student in AI and ML in Coimbatore, graduating in May 2027" | F:9 | n/a |
| 8 | Hero (72)/(54)/(45) block | Niranjan P N; Full Stack Developer, ML/AI Engineer; Full-time from May 2027; Coimbatore, Tamil Nadu, India | F:5 | n/a |
| 9 | Hero margin note | "that's what SHAP is for" | Opinion, ties to F:14 | n/a |
| 10 | FIG. 1 bars + aria-labels | Works across the full stack / Explainable ML in real code / Tested code (75 pytest tests) / Hackathon finalist / Industry internship / − CGPA 7.15 | F:11, F:14, F:15, F:22, F:9. CGPA on the bar is allowed by DECISIONS #12 | Re-point the evidence for "Works across the full stack" (see B1) |
| 11 | FIG. 1 aria-label, full-stack bar | "Aegis ClaimAssist: Next.js portals, 39 REST APIs in FastAPI, MySQL underneath." | F:14 (inferred from the stack) | Fine as a project description. The authorship issue is covered by B1. |
| 12 | FIG. 1 caption / note | "Illustrative, not a trained model…"; "yes, it's a little biased" | BUILD_PROMPT §6 | n/a |
| 13 | `#project-aegis` | 2026; 39 REST APIs; 9 workflow stages; audit entry at every transition; XGBoost 0–100; SHAP; 75 pytest tests; synthetic dataset; no OCR; stack FastAPI · MySQL · Next.js · TypeScript · XGBoost · SHAP; repo Claim-Processing | F:14 | n/a |
| 14 | `#project-aegis` PROBLEM | "…needs separate portals for clients, agents and managers. Its fraud-risk scores need a reason behind them." | F:14 (paraphrase) | n/a |
| 15 | FIG. 2 | Stage 1 … Stage 9 (generic labels), "Fraud-risk score XGBoost · 0–100", "SHAP explains each score", plus the svg aria-label | F:14. No invented stage names | n/a |
| 16 | `#project-medequip` | 2026; 12+ telemetry parameters; 20,000+ records; XGBoost failure model from scratch; FastAPI backend; managed MySQL; later a hospital equipment platform; team, Cognizant Hackathon 2026; backend and ML engineer; team reached finals; stack XGBoost · FastAPI · React · MySQL; repo Cognizant-Project | F:15 | n/a |
| 17 | `#project-ai-agent` | 2025; browser automation agent; DeepSeek-R1 + Gemini API; repo Ai-Agent | F:16. No 97.45% | n/a |
| 18 | `#experience-aroganam` + FIG. 3 | May 2026 · 1 month · Coimbatore; Full Stack Intern; website in Next.js + Tailwind + Firebase; Arohive Student-module FRD, 22 attributes, 11 feature areas, full CRUD; frontend/backend/REST/DB design | F:11 | n/a |
| 19 | Claims 2–4 | 39 APIs, 9 stages, audited; XGBoost 0–100 on synthetic data + SHAP; 75 pytest tests | F:14 (project facts). Authorship: see row 4 | Phrase as "wherein the Aegis project…" once claim 1 is re-based |
| 20 | Claims 5, 6 | Cognizant 2026 finals, MedEquip team; XGBoost failure model, FastAPI backend, MySQL | F:15, F:22 | n/a |
| 21 | Claim 7 | "built the Aroganam Technologies website and a Student-module FRD in a one-month internship" | F:11 | Minor: "wrote a Student-module FRD" matches F:11 better than "built" |
| 22 | Claim 8, history entry, summary bullet 5 | "built a real-time credit risk system in 24 hours at the INDUSTRI AI Hackathon, IIT Madras" (2026) | F:22. "Real-time" is in FACTS | n/a |
| 23 | Claim 9, history entry, FIG. 4 caption | Registered industrial design, Govt. of India, Aug 2024, baby chair with integrated airbag; "Owner's render" | F:22, DECISIONS #3/#8. Called a "registered design", not a patent. No mechanism claims | n/a |
| 24 | FIG. 4 `img[alt]` | "3D render of a high chair with a grey tray, dark seat, metal legs and a U-shaped cushion on the backrest." | Matches the image visually. Makes no airbag-function claim | n/a |
| 25 | `#materials` groups | XGBoost, SHAP · Python, TypeScript, SQL · React, Next.js, FastAPI, REST APIs, Firebase, Tailwind CSS · MySQL, pytest · Azure, AWS, Git/GitHub | F:26; each has a Used-in link | See B4/B5 on per-tool evidence |
| 26 | `#history` | Jan 2026 Deloitte Australia Data Analytics Job Simulation on Forage; Jun 2025 AZ-900 (CERTIFICATION); Feb 2025 AWS Cloud Practitioner Essentials (COURSE, "not the certification"); Sep 2023 – May 2027 B.E. … CGPA 7.15 | F:22, F:24, F:9. CGPA in the education entry is allowed | n/a |
| 27 | `#ask` chips | When can you start? / part in MedEquip / SHAP in Aegis / AWS a certification? / internship / baby chair a patent? | Questions only. Targets support them (see B) | n/a |
| 28 | Summary modal (5 bullets) | B.E., SKCT, from May 2027; Aegis numbers; MedEquip finalist + part; Aroganam May 2026; INDUSTRI | F:9, F:11, F:14, F:15, F:22. No CGPA (DECISIONS #12 satisfied) | n/a |
| 29 | `#contact` + footer | Email, Gmail compose, GitHub, LinkedIn, LeetCode, resume; "© 2026 Niranjan P N · Coimbatore" | F:5, F:7 | n/a |
| 30 | `<title>`, og:title, twitter:title, JSON-LD `jobTitle` / `address` / `alumniOf` / `sameAs` | Niranjan P N, Full Stack and ML Engineer; Coimbatore, Tamil Nadu, IN; Sri Krishna College of Technology; the three profile URLs | F:5, F:7, F:9 | n/a |
| 31 | og:image:alt vs `og.png` | The alt is the H1 sentence, but the image shows "Niranjan P N / FULL-STACK × EXPLAINABLE ML" | Not a fact error. The alt doesn't describe the image | Change the alt to "Niranjan P N: full-stack × explainable ML" |
| 32 | Canonical / og:url / JSON-LD url | `https://niranjan-p-n.vercel.app` | Placeholder, flagged with MISSING FACT | Replace once the domain is known |

**Link targets (all OK):**
- `github.com/niranjananitha/Claim-Processing`, `/Cognizant-Project` and `/Ai-Agent` match F:14–16.
- `github.com/niranjananitha` matches.
- `linkedin.com/in/niranjan-p-n-1545a2290` matches.
- `leetcode.com/u/Niranjananitha/` matches.
- `mailto:niranjanperumalsamy@gmail.com` and the Gmail compose URL match.
- `/Niranjan_P_N.pdf` matches F:7 and exists in `out/`.
- All 21 in-page anchors resolve to an existing `id`.

**Forbidden-content sweep (all clean):**
- No MedScholar, plant disease, 97.45%, MovieMind, SafeX or IEEE paper on the page.
- "patent" appears only in "written as patent claims" (the page concept) and the question "Is the baby chair a patent?".
- The AWS item is labelled COURSE.
- No CGPA in the hero, status line, lede, summary or meta.
- No invented FIG. 2 stage names and no airbag-mechanism claims.

## B. Evidence-link mismatches

1. **FIG. 1 "Works across the full stack" → `#project-aegis`.** The Aegis card does not say what Niranjan did (role is TODO). The supporting fact is F:11 ("Worked across frontend, backend, REST API integration and database design"). Re-point it to `#experience-aroganam`.
2. **Claim 1 → `#project-aegis`.** That card supports neither "React frontends" (not in the Aegis stack) nor personal authorship. Re-point to `#experience-aroganam` + `#project-medequip` after rewording.
3. **Claim 8 → `#history-industri-2026`.** The target only restates the claim (no repo, no further detail). It is circular but not contradictory. Acceptable until the INDUSTRI details are supplied.
4. **§5 "Machine learning: XGBoost · SHAP → Used in MedEquip".** The MedEquip card has XGBoost but no SHAP. Show per-tool Used-in links, or note "SHAP: Aegis only".
5. **§5 "Languages: Python".** No linked card names Python; it is only implied by FastAPI/pytest. Weak but defensible. Consider adding "Python" to the Aegis/MedEquip stack line only if the owner confirms it.

## C. MISSING FACT coverage

`out/index.html` contains 25 `<!-- MISSING FACT:` comments. They cover these FACTS TODOs:
- internships before May 2027
- Aroganam live URL
- Aegis demo URL, screenshots and "what I'd do differently"
- MedEquip v2 details
- what the AI agent automates
- registered design number, co-inventors and legal type
- logo meaning

The builder also added comments beyond FACTS: Aegis role, FIG. 2 stage names, production domain, and INDUSTRI team/part/result.

**Not covered: three TODOs are omitted from the page with no comment.**
- MovieMind: live link TODO (F:17). It is listed only under `excluded` in `content/projects.json`.
- SafeX capstone: "My part" TODO (F:18). Same situation.
- IEEE paper: status, venue and co-authors TODO (F:20). It is not referenced at all.

Add a `<!-- MISSING FACT: … -->` for each one, e.g. in the Work section.

## D. Ask-the-filing notes (source only; not present in `out/`)

These will ship once the island bundle is built. Two issues:
- `why-shortlist.md`: "I work across the backend, the frontend and the model. Aegis ClaimAssist has 39 APIs…" has the same implied Aegis authorship as rows 1/4. Base it on F:11/F:15.
- `site-built-with.md` and the visible §8 intro ("A search runs over hand-written notes in your browser") are untrue in the current build, because the notes and search script are not shipped. Fix the build, not the copy.

All other notes trace to FACTS. CGPA appears in `cgpa.md` / `fig1-negative-bar.md`, which DECISIONS #12 allows.

## E. TODO facts skipped (for the owner)

- Internships before May 2027: open or not? (F:5)
- Aroganam company website live URL (F:11)
- Aegis ClaimAssist: your role (solo/team, which parts), demo URL, screenshots, "what I'd do differently", names of the 9 workflow stages (F:14)
- MedEquip v2 (hospital equipment platform) details (F:15)
- AI Automation Agent: what it automates, your role, result (F:16)
- MovieMind live link (F:17)
- SafeX capstone: your part (F:18)
- IEEE paper: status, venue, co-authors (F:20)
- INDUSTRI AI Hackathon: team or solo, your part, result (F:22)
- Registered design: design number, co-inventors, legal type (F:22)
- Logo "NA" meaning (F:28)
- Production domain for canonical/OG URLs (not in FACTS)

UNTRACED: 5
