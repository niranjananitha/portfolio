# Owner decisions

These override BUILD_PROMPT.md where they conflict. Every agent reads this file.

## 2026-11-28
1. **Evolve the existing code base, don't rebuild from scratch.** Keep the current Next.js app in `src/` and refactor it toward BUILD_PROMPT.md: tokens, sections, islands, verify scripts, content in `/content`. Remove dependencies only once nothing uses them. "Scaffold" in iteration 1 means restructuring the existing app, not running create-next-app.
2. **Email and resume are confirmed.** Use the email already in `src/data/profile.ts` and the existing `public/Niranjan_P_N.pdf`. FACTS.md has been updated.
3. **The registered-design image ships on the site.** `docs/assets/registered-design-baby-chair.jpeg` is the owner's render of the registered baby-chair design, not a layout reference. Show it with the design-registration entry in §6 (Prosecution history). At build time, copy it to `public/` under a clean filename, with alt text and explicit width and height.
4. **There are no layout screenshots.** `/docs/refs/` is empty, so the layout numbers come from the reference site's CSS (see PATTERNS.md).

## 2026-11-29 (PATTERNS.md approved; owner delegated the open questions to Claude)
5. **PATTERNS.md is approved.** Build from it.
6. **LinkedIn:** `linkedin.com/in/niranjan-p-n-1545a2290` is the correct URL (FACTS.md updated).
7. **Contact:** a `mailto:` link and a mailto form are the default, so they work without JS. Add a small secondary "Open in Gmail" link, a plain `<a>` to the Gmail compose URL that also works without JS.
8. **Registered-design details from the reference site are NOT used.** That covers the design number, dates, co-inventors and airbag position. Drop the current line drawing (FigureThree) and show the owner's render only, with a caption that states only FACTS.md content.
9. **Tokens stay as given in §6.** S10 passes on the accent difference. Keep `--pencil` off buttons, headings and fills.
10. **Hero document number "(10) No. NPN-2027-AIML" is removed.** Use "Sheet 1 of N" instead.
11. **Verification runs headless only.** Playwright and Lighthouse use headless Chromium. Never open a visible browser window on the owner's screen.
12. **CGPA placement (resolves an A6 over-correction):** FACTS.md keeps the CGPA out of the hero only. BUILD_PROMPT §6 explicitly asks for the FIG. 1 negative bar to read "CGPA 7.15", so it does. The CGPA appears in the education entry, on the FIG. 1 bar and in the Ask note. It never appears in the hero, the status line, the lede or the summary modal.
13. **S5 JS budget: islands ship as plain TypeScript, not React (Claude's call; the owner delegated technical choices).**
    - **Problem:** the React 19 + Next 16 runtime alone is about 131 KB gz, which is over the 120 KB gate. Every section is already static HTML, so nothing on the client needs React.
    - **Plan:**
      - A post-export step (`scripts/postexport.mjs`) removes the Next runtime `<script>` tags and the inline RSC payload from `out/*.html`.
      - It injects one small module bundle that esbuild builds from `src/islands/*.ts`: CommandPalette, SummaryModal, AskTheFiling, ShapWaterfall, PersonalisationBanner and GitHubPanel.
      - `@vercel/analytics` is replaced by its plain `<script defer src="/_vercel/insights/script.js">` tag, which is what the React component renders anyway.
    - **Trade-offs:**
      - `next dev` still works for styling, but islands are tested against the exported build.
      - We give up client-side React, which this page never used.
14. **Aegis ClaimAssist was a solo build (owner, 2026-11-29):** backend, frontend, ML model and tests. FACTS.md is updated. "I built…" phrasing is allowed for Aegis, and FACT_AUDIT-1 items 1–3 are resolved by this. The H1 positioning line is the owner's own and stays verbatim (BUILD_PROMPT §1).

## 2026-11-30
15. **Languages implied by a FACTS stack count as "Used in" (Claude's call, resolving FACT_AUDIT-2):**
    - Python is traced via FastAPI, XGBoost and pytest, and SQL via MySQL.
    - Each link shows its basis in a small line on the page, so a reviewer can check the reasoning.
    - React now points only at MedEquip, whose FACTS stack lists it, with a note that MedEquip was a team build and my part was the backend and the model.
16. **Canonical URL is no longer a hard-coded placeholder.**
    - `src/lib/site.ts` uses `SITE_URL` if set, otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, which is set automatically on every Vercel build.
    - Local builds point at `http://localhost:4173`.
    - The canonical domain is therefore deploy configuration, not a FACTS claim.
17. **Hero opinion confirmed by the owner (2026-11-30):** "My view: a model score with no reason attached is hard to act on." It stays verbatim and counts as the owner's own opinion, not an untraced claim.

## 2026-12-01
18. **Owner override: the registered-design figure (FIG. 4) becomes a rotating 3D dot cloud.** The owner chose this knowingly over a stippled 2D option, after being told it overrides BUILD_PROMPT §2.2 ("Three.js dot morphs" on the reference identity list) and the §6 3D/particle ban. The override applies to FIG. 4 only.
    - **Keep it ours:**
      - No Three.js. A plain canvas-2D renderer of a few KB in `src/islands/`.
      - Dots are `--ink`/`--cobalt` on the figure's drafting grid, never orange.
      - No shape-to-shape morph and no scroll-linked behaviour.
      - Points are sampled at runtime from the owner's render.
    - **Honesty:** depth is illustrative, because there is only one 2D view. Yaw sways about ±30°; no full spin, which would show the cloud is flat. The caption says the points are sampled from the owner's render and the depth is illustrative. No claims about the chair's parts or the airbag.
    - **Accessibility:**
      - A visible Pause/Play button, at least 44px (WCAG 2.2.2).
      - Static under `prefers-reduced-motion`.
      - Pauses off-screen and when the tab is hidden.
      - The canvas has `role="img"` with the existing alt text.
    - **Progressive enhancement:** the JPEG stays as the no-JS fallback (S4).
    - **Reviewers:** do not deduct for the dot cloud itself under §2.2 or §9. Do deduct if it uses his colours or morphs, or if it breaks a gate.
19. **Skills and First 90 days stay as built (owner, 2026-12-01).** Same layout pattern as the reference (approved in PATTERNS), different identity.

20. **First 90 days is always visible (owner, 2026-11-29).** Heading "If you hire me: my first 90 days"; text rewritten from the resume, every number traced to FACTS.md. A Full stack / ML/AI switch (JS) picks the plan; `?for=` still sets the company and picks the plan by role. Overrides DESIGN 4.15 "only with ?for=". Open in Gmail is now a button matching Copy email.
21. **Education moved to §3 as its own card (owner, 2026-11-29: "too boring and unnoticed").** Section heading is now "Experience and education". The card shows the degree, Graduating / Then / CGPA (CGPA kept at body size, not as a headline number), and a timeline from Sep 2023 to May 2027 with the registered design, AZ-900 and the internship placed by their real dates and linked to §6. Id renamed `history-education-skct` to `education-skct`. The Copy email button was removed; the palette keeps "Copy email address".
