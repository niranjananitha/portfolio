You are building my portfolio website from scratch in this repo. Read this whole prompt before doing anything.

# 0. SETUP (do this first)
- Brand files are in /public/brand/ (mark.svg, mark-paper.svg, mark-dark.svg, favicon.svg, lockup.svg, lockup-paper.svg, nav-logo.svg).
- Design reference screenshots are somewhere in /public/. Find every reference image (not the brand files) and MOVE them to /docs/refs/. They must never ship in the deployed site.
- Create /docs/ and save this prompt there as /docs/BUILD_PROMPT.md. Save Section 7 as /docs/FACTS.md.
- Every sub-agent works from these files, not from chat memory.

# 1. MISSION
A single-page portfolio for Niranjan P N. A recruiter must be able to decide "shortlist for Full Stack / ML Engineer?" in under 30 seconds, and a technical reviewer must be able to check every claim in under 3 minutes.
Positioning line (keep it): "I build full-stack apps whose machine learning can explain itself."

# 2. HARD RULES
1. Facts come ONLY from /docs/FACTS.md. No invented metrics, users, testimonials, star counts or logos. If something is marked TODO, leave that item out, add <!-- MISSING FACT: ... --> in the code, and list it for me at the end.
2. Borrow patterns, not pixels. The reference site (https://vinoth322006.github.io/portfolio/, repo vinoth322006/portfolio) and the images in /docs/refs/ are study material. Copy their layout, spacing, density and features. NEVER copy their colours, fonts, logo, copy or signature visuals. His identity, which you must avoid: paper #f4f1ea + signal orange #ff4f1a, Bricolage Grotesque / Public Sans / Instrument Serif / IBM Plex Mono / Caveat, offset hard-shadow buttons, a hand-drawn underline under headings, the holographic certificate card deck, certificate "stamps", Three.js dot morphs, and a letter + coloured dot logo.
3. MedScholar is a friend's project. Do not include it.
4. Progressive enhancement: the page is complete with JS disabled. JS only adds feel.
5. No UI kits (no shadcn, MUI, Bootstrap, Tailwind default theme). Hand-written CSS with custom properties.
6. No API keys in the client. "Ask the filing" runs fully in the browser (BM25).

# 3. MULTI-AGENT SETUP
Use sub-agents (Task tool). They communicate only through files in /docs/.
- A1 Recon: study the reference site source + every image in /docs/refs/. Write /docs/PATTERNS.md: at least 12 patterns, each marked ADOPT / ADAPT / REJECT with a reason. For each image, record: grid columns and gutter, max content width, section spacing, type scale ratio, card density, and where the eye lands first. Take structure; leave identity.
- A2 Content: write /content/*.json (one file per section) only from FACTS.md, following the writing rules in Section 9.
- A3 Design: write /styles/tokens.css and /docs/DESIGN.md from Section 6 + PATTERNS.md.
- A4 Builder: implements the site.
- A5 Critic: fresh context, no builder history. Scores the running site against Sections 1, 2.2 and 9. Writes /docs/CRITIQUE-<n>.md.
- A6 Fact Auditor: fresh context. Traces every visible number, date and claim to a line in FACTS.md. Writes /docs/FACT_AUDIT-<n>.md.

# 4. THE LOOP
RECON (A1) → SPEC (A2 + A3 in parallel, then A6 checks the content) → BUILD (A4) → VERIFY (scripts) → CRITIQUE (A5 + A6) → FIX → repeat.
- STOP after A1 and show me PATTERNS.md. Wait for my approval before building.
- Iteration 1 = scaffold + verify scripts + every section as plain semantic HTML with tokens applied. No JS islands yet.
- Fix order: broken > inaccurate > inaccessible > slow > ugly.
- Log each iteration in /docs/LOOP_LOG.md: what failed, the root cause, what changed, and the scores before and after.
- If a fix lowers an earlier score, revert it and try a different approach.
- Max 6 iterations. If gates still fail, write /docs/BLOCKERS.md and stop.
- New ideas go to /docs/LATER.md, not into the current iteration.

EXIT when ALL pass:
S1 Lighthouse mobile: Perf ≥95, A11y 100, Best Practices ≥95, SEO 100
S2 0 axe-core violations
S3 WCAG AA contrast on all text
S4 All content readable with JS disabled (Playwright, javaScriptEnabled:false)
S5 Initial JS ≤120 KB gzipped, LCP <2.0 s on Fast 4G
S6 No horizontal scroll at 360px; touch targets ≥44px
S7 prefers-reduced-motion disables non-essential motion
S8 0 claims that can't be traced to FACTS.md
S9 Critic's anti-AI score ≥90/100
S10 Distinctness: compare our hero with the reference hero. FAIL if any two match: background hue family + accent hue, display font, logo construction, hero layout, button style, heading underline treatment.
Write these as /scripts/verify/*.mjs and wire them to `npm run verify`, which prints one PASS/FAIL table.

# 5. STACK
- Next.js (current stable, App Router), output: 'export' (fully static), TypeScript strict. Deployed on Vercel.
- CSS Modules + /styles/tokens.css. Fonts via next/font/google: Source Serif 4, IBM Plex Sans, JetBrains Mono, Kalam (Latin subset, only the weights used).
- Content in /content/*.json + /content/notes/*.md, validated with zod at build time. The build fails if a referenced project or skill doesn't exist.
- Client islands only: CommandPalette (Ctrl/Cmd+K), SummaryModal, AskTheFiling (BM25), ShapWaterfall, PersonalisationBanner, GitHubPanel (hidden if the API fails). Everything else renders to static HTML.
- SEO: JSON-LD Person + ProfilePage, an OG image (1200×630) built from lockup-paper.svg, sitemap, robots, canonical URL. Favicon from favicon.svg, plus favicon.ico (16/32/48) and apple-touch-icon (180).
- Vercel Web Analytics only. No trackers.

# 6. DESIGN: concept "The Filing"
The site reads like a technical patent filing: figure labels ("FIG. 2 — Claim workflow"), "Sheet 3 of 7", numbered claims, a prosecution-history timeline. Layout and spacing follow /docs/refs/; identity comes from this section.

Tokens (contrast already verified):
--paper #f3f0e8 | --sheet #e9e5da (alternate sections) | --card #fbfaf6
--ink #151515 (16:1) | --ink-2 #3b3832 (10.3:1) | --muted #5f594f (6.1:1)
--cobalt #2340c8 (7:1, links, numerals, kickers) | --pencil #b3302a (5.5:1, margin notes ONLY)
--rule rgba(21,21,21,.16) | --grid rgba(35,64,200,.06) (24px drafting grid, hero + figure frames only)
Fonts: display = Source Serif 4 (600–800, opsz) | body = IBM Plex Sans 18px/1.65 | mono = JetBrains Mono (kickers, figure labels) | hand = Kalam (margin notes, max 1 per section)
Type scale 1.25. H1 clamp(2.6rem, 6vw, 4.6rem). Max width 1120px.

Logo: an NA monogram. The N's right stem doubles as the A's left leg; the N is ink, the A's leg and crossbar are cobalt. Nav uses nav-logo.svg at 28–32px. Never recolour, outline, add effects or swap fonts. Minimum 16px.

Components:
- Buttons: 1.5px ink border, square corners, NO shadow. On hover, an ink fill slides in from the left. Primary = ink fill, paper text.
- Cards: 1px rule border, card background, a mono label strip on top. No rounded-2xl, no drop shadows.
- Section header: mono cobalt kicker ("§ 4 — CLAIMS"), then a serif H2. No underline squiggles.
- Figure frame: thin border, mono caption, "Sheet x of y" at top right.
- Reference numerals with leader lines (10, 12, 14…) in at most 3 places on the page.
- Margin notes: Kalam, red pencil, rotated −1.5°, max 1 per section, and they must be specific and true.

Signature: FIG. 1 "Why shortlist Niranjan?" drawn as a SHAP waterfall, in pure SVG with <8 KB JS. Base = "Average fresher", output = "Shortlist". Positive bars: Ships full-stack end to end; Explainable ML in real code; Tested backend (75 tests); Hackathon finalist; Industry internship. One small NEGATIVE bar: CGPA 7.15, shown honestly. Bars are qualitative, with no fake SHAP values. Caption: "Illustrative, not a trained model. Every bar links to its evidence." Clicking a bar scrolls to its evidence.

Motion allowed: fade-up (opacity + 8px), bars drawing in, leader lines drawing in, button fill slide; 180–400 ms. BANNED: parallax, typewriter text, cursor followers, particles, scroll-jacking, 3D.

# 7. FACTS (copy to /docs/FACTS.md)
Identity: Niranjan P N · Coimbatore, Tamil Nadu, India · targeting Full Stack Developer and ML/AI Engineer roles · full-time from May 2027 · internships before then: TODO
Links: github.com/niranjananitha · linkedin.com/in/niranjan-p-n · leetcode.com/u/Niranjananitha · email: TODO · resume PDF: TODO (/public/Niranjan-P-N-Resume.pdf)
Education: B.E. in Artificial Intelligence and Machine Learning, Sri Krishna College of Technology, Coimbatore, Sep 2023 – May 2027, CGPA 7.15. Show the CGPA in the Education entry only, not in the hero.
Experience: Full Stack Intern, Aroganam Technologies, Coimbatore, May 2026 (1 month). Built the company website (Next.js + Tailwind CSS + Firebase). Wrote the FRD for the Student module of Arohive, a multi-role platform (22 profile attributes, 11 feature areas, full CRUD). Worked across frontend, backend, REST API integration and database design. Live URL: TODO
Projects, in priority order:
1. Aegis ClaimAssist, an AI-powered insurance claims platform (2026). Repo niranjananitha/Claim-Processing. Role-based portals for clients, agents and managers; 39 REST APIs; a 9-stage claim workflow with an audit entry at every transition; an XGBoost fraud-risk model scores each claim 0–100; SHAP explains each score; 75 pytest tests; synthetic dataset; documents handled as text/form fields (no OCR). Stack: FastAPI, MySQL, Next.js, TypeScript, XGBoost, SHAP. Demo URL / screenshots / "what I'd do differently": TODO
2. MedEquip, medical equipment predictive maintenance. Repo niranjananitha/Cognizant-Project. v1 was a team build for the Cognizant Hackathon 2026, where the team reached the finals. My role: backend and ML engineer. I built the XGBoost failure model from scratch and the FastAPI backend, and managed the MySQL database. Data: 12+ telemetry parameters across 20,000+ records. Later extended into a hospital equipment platform (v2 details: TODO). Stack: XGBoost, FastAPI, React, MySQL.
3. AI Automation Agent (2025), a browser automation agent. Repo niranjananitha/Ai-Agent. Uses DeepSeek-R1 + Gemini API. What it automates: TODO. Do NOT show "97.45% confidence".
4. MovieMind, a movie recommender (Next.js, Firebase, Zustand, Vercel). Include only if a live link is added: TODO
5. SafeX capstone (IN PROGRESS), with teammate Harish G: XAI-based decision auditing for autonomous vehicles (YOLOv8, LIME/SHAP, MAPPO, GNN, Hyperledger Fabric/PBFT). My part: TODO
Research: IEEE paper "Smart Vision-Based Accident Detection and Alert System Using YOLOv8 and Explainable AI". Status, venue, co-authors: TODO. Leave it out until the status is filled in.
Achievements: Cognizant Hackathon 2026 Finalist (MedEquip, team) · INDUSTRI AI Hackathon, IIT Madras 2026: built a real-time credit risk system in 24 hours · Deloitte Australia Data Analytics Job Simulation (Forage), Jan 2026 · Registered industrial design, Govt. of India, Aug 2024: baby chair with integrated airbag (design number, co-inventors, legal type: TODO; call it a "registered design", not a "patent", unless confirmed otherwise)
Certifications: Microsoft Certified: Azure Fundamentals (AZ-900), June 2025 · AWS Cloud Practitioner Essentials, Feb 2025, labelled "Course" (it is NOT the certification)
Skills (each needs ≥1 "Used in" project, or cut it): ML: TensorFlow, Keras, scikit-learn, XGBoost, SHAP · CV: CNNs, transfer learning, YOLOv8 · Languages: Python, TypeScript, JavaScript, Java, SQL · Web: React, Next.js, FastAPI, Flask, REST APIs, SQLAlchemy, Alembic, JWT auth, Firebase, Tailwind CSS · Data/testing: MySQL, SQLite, pytest, Pandas, NumPy, Matplotlib · Cloud/tools: Azure, AWS, Vercel, Git/GitHub, Postman, Google Colab
Logo meaning ("NA"): TODO
EXCLUDED: CNN plant disease project, MedScholar.

# 8. SECTIONS (single page, in order)
Nav: nav-logo · Work · Experience · Claims · Record · Contact · Ctrl+K button · "30-sec summary" · Resume
§0 Hero: status line "Open to Full Stack & ML Engineer roles · from May 2027", H1 positioning line, 2-line lede, CTAs (View work / Resume). With ?for=Company&role=Role, show "Prepared for <Company>".
§1 FIG. 1: the SHAP waterfall
§2 Description of the work: project cards laid out as Problem / What I built / My role / Result / Stack / Links / What I'd do differently
§3 Experience: Aroganam
§4 Claims: the resume written as numbered patent-style claims, each linking to its evidence
§5 Materials & methods: grouped skills with "Used in →" links
§6 Prosecution history: timeline (education, hackathons, design registration, cert, internship)
§7 First 90 days: ONLY rendered when ?for= is present; a 3-phase plan tailored by role
§8 Ask the filing: BM25 over 40–60 hand-written Q&A notes in /content/notes/, falling back to a pre-filled email
§9 Correspondence: email, links, a mailto: form (no backend), resume
Footer: lockup · "© 2026 Niranjan P N · Coimbatore" · "Built with Next.js and hand-written CSS. No templates." · back to top
30-sec summary modal: max 5 bullets from FACTS.md + a resume button.

# 9. ANTI-AI-LOOK RULES (the Critic scores these out of 100)
Visual bans (−10 each): purple/indigo gradients, glassmorphism, blurred blobs, neon glows, emoji icons, icon-in-circle feature grids, rounded + soft-shadow cards everywhere, skill progress bars or percentages, centred gradient-headline hero, Inter/Poppins/Space Grotesk/Montserrat, stock 3D illustrations, fake browser mockups, dark mode as the default.
Writing bans (−5 each): passionate, leverage, seamless, cutting-edge, robust, innovative, delve, journey, unlock, elevate, harness, "highly motivated", "results-driven", "fast-paced world", more than 1 em dash per paragraph, rule-of-three adjectives, Title Case headings.
Human signals the Critic must find: specific numbers with context; first person, short plain sentences; at least one real opinion; honest scope ("team project, my part was…", "in progress", the negative SHAP bar); asymmetric layouts; real screenshots of my apps; 1–2 true, slightly funny margin notes.
Copy rules: sentences ≤22 words, paragraphs ≤3 sentences, no adjective without a fact behind it, sentence-case headings.

# 10. START NOW
1. Do Section 0 setup.
2. Run A1 Recon and show me /docs/PATTERNS.md. Then wait for my approval.
3. After approval, run the loop in Section 4 until every exit criterion passes or 6 iterations are done.
4. At the end, give me: the list of TODO facts you skipped, the final scores table, and how to deploy to Vercel.
Never invent a fact. Never copy the reference site's identity. When in doubt, leave it out and log it.
