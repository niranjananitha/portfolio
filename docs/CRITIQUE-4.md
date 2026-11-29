# CRITIQUE-4 (focused round: FIG. 4 dot cloud)

Checked headless at 1280 and 360, with reduced motion, and with JS off. Per DECISIONS #18, the dot cloud's existence is not penalised.

| Item | Change | Reason |
|---|---|---|
| Starting point (round 3) | 92 | Carried over. |
| FIG. 4 identity | 0 | Dots are ink and cobalt on the drafting grid. No orange and no morph. |
| FIG. 4 accessibility | 0 | The Pause/Play button is 150x44 px and `aria-pressed` toggles. Reduced motion gives a static canvas with no button. With JS off the canvas and button are hidden and the 1280px JPEG shows. The canvas has `role="img"` with the alt text. |
| FIG. 4 layout | 0 | No horizontal scroll (scrollWidth is 1280 and 360). The cloud sits centred, with the button at the bottom left and clear of the cloud. The caption wraps cleanly at 360. No console errors. |
| FIG. 4 caption | 0 | The honest note "dots sampled from it and illustrative depth" is present. There are no claims about parts. |
| Regression | 0 | The full-page capture at 1280 is unchanged apart from FIG. 4. |

The cloud is dense but legible. It reads as a high chair, with a cobalt cushion and tray area against the dark body.

## Still open from CRITIQUE-3 (no new deductions)
- § 7 numbering gap when `?for=` is absent.
- Claim evidence links wrap unevenly.
- Hero proof line is small (13px).
- No internship item in the hero proof lines.
- "75 pytest tests" is repeated on the Aegis card.
- Owner TODOs are unchanged: real screenshots, demo URLs, the registered design number, `SITE_URL`.

Minor, optional: the alt text names the tray, legs and cushion. These are visible in the render but absent from FACTS, so they are a visual description only.

SCORE: 92/100
