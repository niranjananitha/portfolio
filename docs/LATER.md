# Later

Ideas and open questions that are out of scope for the current iteration. Newest first.

## From iteration 1 (builder)

### Owner questions
- **Production domain (MISSING FACT).** `metadataBase`, the canonical URL, OG URLs, `sitemap.xml`, `robots.txt` and the JSON-LD use the placeholder `https://niranjan-p-n.vercel.app` (in `src/lib/site.ts`). Which domain will the site use? The built HTML has a `<!-- MISSING FACT: seo: production domain … -->` marker.
- **JS budget (S5) vs the stack.** The React 19 + Next 16 App Router runtime alone is about 131 KB at gzip -9 (two chunks of 71.6 KB and 46.8 KB, plus about 13 KB of loader and router code). It is the same under webpack (about 143 KB with next/image). The page's own code is under 1 KB, Vercel Analytics adds 4.9 KB, and the total is 133 KB. The 120 KB gate can't pass with the App Router runtime on the page. Options:
  1. Raise the S5 budget to about 140 KB (Lighthouse P98 and LCP 1.8 s already pass).
  2. Add a post-export step that strips the Next runtime `<script>` tags from `out/*.html` and writes the islands as small vanilla TS modules instead of React client components. S5 would drop to about 15 KB, but the islands could not use React.
  3. Keep the React islands and accept the S5 fail.
- **Experience `h3`.** To avoid a Title Case heading, the card heading is the org ("Aroganam Technologies") and the job title sits under it as a mono label. Revert this if the owner prefers "Full Stack Intern" as the heading.

### Gate notes (scripts/verify not edited)
- `lib.mjs` `latestDoc()`: the regex is built from a template literal (`` `^${prefix}-(\d+)\.md$` ``). In a template literal `\d` becomes `d` and `\.` becomes `.`, so the pattern is `^FACT_AUDIT-(d+).md$`. It never matches, so S8 and S9 always report "no … yet". The fix is `\\d` and `\\.`.
- `docs/FACT_AUDIT-0.md` has two `UNTRACED:` lines (20 before fixes, 0 after). S8 reads the first match, so even with the regex fixed it would read 20. A6 should write `FACT_AUDIT-1.md` with a single final line.
- S4 collects `name` strings from `projects.json → excluded` (MovieMind, SafeX capstone). Those projects must stay off the page (FACTS: MovieMind needs a live link; SafeX "my part" is TODO), so S4 can't pass unless the gate also skips `excluded`, as it already skips `missing` and `cut`.
- S9's Title Case lint flags the project name "AI Automation Agent" (a proper noun from FACTS). Renaming it would change a fact.

### Build and tooling
- `eslint.config.mjs` crashes: `FlatCompat` + `eslint-config-next@16` causes a circular-structure error. Next 16's config is flat-native, so replace it with `import next from "eslint-config-next"`. `npm run lint` is currently broken. This was not touched in iteration 1.
- The no-JS contact form posts `text/plain` to a `mailto:` action, so Company, Role, Your name and Message all land in the email body. A GET form would drop every field except `subject` and `body`. The JS island should build the `subjectTemplate` and `bodyTemplate` from the fields.
- Margin notes: only 2 of the 7 content notes render (hero, FIG. 1), per DESIGN §4.7 ("2 on the whole page"). The other five (Aegis, experience, claims, materials, history) are in content if the critic wants one more.
- Ask (§8) intro says "Type a question", but the static fallback has no input yet. When the AskTheFiling island lands, render the form under `html.js` and keep the suggestion links as the no-JS path.
- `scripts/gen-assets.mjs` could become an npm script (`gen:assets`) if the brand SVGs change often.

## Polish from CRITIQUE-3 (optional; all gates already pass)
- Without `?for=`, the section numbers jump from § 6 to § 8. Add a muted "§ 7 appears when the link names a company" row, or renumber.
- Claim evidence links wrap inconsistently (claim 7 splits "§ 3 / Aroganam"). Make them consistently inline or block.
- Hero proof line: raise it from 13px mono and consider adding the Aroganam internship.
- "75 pytest tests" appears twice on the Aegis card.
