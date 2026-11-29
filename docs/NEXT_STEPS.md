# Next steps (resume point)

## Progress: 100% complete: all 10 exit gates pass (2026-11-30; FIG. 4 dot cloud added 2026-12-01, still 10/10, critic 92) (updated after every step)

| Step | Weight | Status |
|---|---|---|
| Setup, recon, PATTERNS approved | 10% | ✅ done |
| Content + design spec + content audit | 15% | ✅ done |
| Verify harness (10 gates) | 10% | ✅ done |
| Iteration 1: static site (7/10 gates pass) | 20% | ✅ done |
| Iteration 2: JS islands, runtime strip, critique fixes | 20% | ✅ done (8/10 gates, 14/14 island checks) |
| Iteration 3+: combined review + fixes until all gates pass | 20% | ✅ done after iteration 3 (critic 92, untraced 0, 10/10 gates) |
| Final hand-off: TODO list, scores, Vercel deploy steps | 5% | ✅ done |

**Left to do:** review iteration 2 (one combined agent), fix what it finds, and get S8 (untraced = 0) and S9 (critic ≥90) to pass. Then the hand-off.

If a session ends mid-loop, start here. Read DECISIONS.md, then LOOP_LOG.md.

## State on 2026-11-29
- **Done:**
  - Setup and recon. PATTERNS.md is approved.
  - Content (A2) and design (A3).
  - The verify harness: `npm run verify` builds and runs all gates; `npm run verify:only -- s4 s6` runs a subset.
  - Iteration 1: the static site, which passes S1 S2 S3 S4 S6 S7 S10.
- **Iteration 1 review:** CRITIQUE-1 scored 64/100. FACT_AUDIT-1 found 5 untraced items, 3 of which were resolved by DECISIONS #14.
- **In progress:** iteration 2, run by the builder agent. It covers:
  - S5: strip the Next/React runtime after export and ship islands as plain TS via esbuild (DECISIONS #13).
  - All six islands.
  - The CRITIQUE-1 and FACT_AUDIT-1 fixes.
  - The brief for it is in LOOP_LOG "Iteration 1: review", plus CRITIQUE-1 and FACT_AUDIT-1.

## To resume
1. Check whether iteration 2 finished: look for `src/islands/`, `scripts/postexport.mjs`, and an "## Iteration 2 (builder)" entry in LOOP_LOG.md.
   - If it is partial, run `npm run build` and then `npm run verify:only` to see the state, and finish the items still missing from the iteration 2 list.
2. Review with ONE combined agent per round (owner's cost preference): critic plus fact auditor. It writes `docs/CRITIQUE-<n>.md` (last line `SCORE: NN/100`) and `docs/FACT_AUDIT-<n>.md` (exactly one `UNTRACED: N` line at the end).
3. Make small fixes inline, then re-run verify. The exit is all of S1–S10. There are at most 6 iterations; after that, write BLOCKERS.md.
4. At the end, give the owner the TODO facts list, the final scores table and the Vercel deploy steps. Send a push notification when done.

## Owner inputs still wanted (none block the build)
1. One real opinion.
2. The 9 Aegis workflow stage names.
3. "What I'd do differently" for Aegis and MedEquip.
4. Credential URLs: AZ-900, Forage, INDUSTRI, and the registered-design number.
5. App screenshots, placed in `docs/assets/`.
6. The production domain. The placeholder is `niranjan-p-n.vercel.app`.

## Nothing is committed yet
All work is uncommitted on `main`. Commit only when the owner asks.

## Paused 2026-11-29
- The owner stopped the iteration 2 builder because of the usage limit. The working tree may hold half-done iteration 2 edits.
- **Next session:** run `npm run build && npm run verify:only` first to see the state, then finish iteration 2.
- Subagents now default to Sonnet (`~/.claude/settings.json` env CLAUDE_CODE_SUBAGENT_MODEL).
