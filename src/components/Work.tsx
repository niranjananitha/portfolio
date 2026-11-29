import type { ReactNode } from "react";
import { content } from "@/lib/content";
import { Band, Missing, NumeralKey, SectionHead, cx, ui } from "./ui";
import s from "./Work.module.css";

type Project = (typeof content.projects.projects)[number];

/** FIG. 2: the Aegis claim workflow, drawn compact. FACTS does not name the 9
 *  stages, so the nodes carry numbers only and the caption says so; an
 *  audit-entry tick marks every transition. */
function Fig2() {
  const stages = 9;
  const node = 22;
  const gap = 14;
  const x0 = 25;
  const y0 = 44;
  const xs = Array.from({ length: stages }, (_, i) => x0 + i * (node + gap));
  const right = xs[stages - 1] + node;
  const midY = y0 + node / 2;
  const brY = y0 + node + 10;
  const brMid = (x0 + right) / 2;
  const boxY = 112;
  const boxH = 44;
  const score = { x: 24, w: 150 };
  const shap = { x: 196, w: 140 };
  const tick2 = xs[1] + node + gap / 2;
  return (
    <svg
      className={ui.svg}
      viewBox="0 0 360 196"
      role="img"
      aria-label="Nine claim workflow stages in a row, numbered 1 to 9; their names are not published here. An audit entry is written at every transition. Each claim gets an XGBoost fraud-risk score from 0 to 100, and SHAP explains each score."
    >
      {xs.map((x, i) => (
        <g key={i}>
          <g
            className={s.stageNode}
            data-fig-node=""
            data-info={
              i < stages - 1
                ? `Stage ${i + 1} of ${stages}: writes an audit entry on transition to stage ${i + 2}.`
                : `Stage ${stages} of ${stages}: final workflow stage, scored 0–100 by XGBoost.`
            }
          >
            <rect x={x} y={y0} width={node} height={node} className={s.stage} />
            <text x={x + node / 2} y={midY + 4} textAnchor="middle" className={s.stageText} data-structural="">
              {i + 1}
            </text>
          </g>
          {i < stages - 1 ? (
            <>
              <line x1={x + node} y1={midY} x2={x + node + gap} y2={midY} className={s.flow} />
              {/* audit entry at the transition */}
              <rect x={x + node + gap / 2 - 3} y={midY - 3} width={6} height={6} className={s.audit} />
            </>
          ) : null}
        </g>
      ))}

      {/* bracket: score and explanation apply to each claim, not to one stage */}
      <path d={`M${x0},${brY - 6} V${brY} H${right} V${brY - 6}`} className={s.bracket} />
      <path d={`M${brMid},${brY} V${brY + 12} H${score.x + score.w / 2} V${boxY}`} className={s.bracket} />

      <g
        className={s.boxNode}
        data-fig-node=""
        data-info="XGBoost scores each claim's fraud risk from 0 to 100."
      >
        <rect x={score.x} y={boxY} width={score.w} height={boxH} className={s.box} />
        <text x={score.x + 10} y={boxY + 19} className={s.boxText}>
          Fraud-risk score
        </text>
        <text x={score.x + 10} y={boxY + 36} className={s.boxText}>
          XGBoost · 0–100
        </text>
      </g>

      <line x1={score.x + score.w} y1={boxY + boxH / 2} x2={shap.x} y2={boxY + boxH / 2} className={s.flow} />
      <path d={`M${shap.x - 6},${boxY + boxH / 2 - 4} L${shap.x},${boxY + boxH / 2} L${shap.x - 6},${boxY + boxH / 2 + 4}`} className={s.bracket} />
      <g
        className={s.boxNode}
        data-fig-node=""
        data-info="SHAP explains each fraud-risk score for reviewers."
      >
        <rect x={shap.x} y={boxY} width={shap.w} height={boxH} className={s.box} />
        <text x={shap.x + 10} y={boxY + 19} className={s.boxText}>
          SHAP explains
        </text>
        <text x={shap.x + 10} y={boxY + 36} className={s.boxText}>
          each score
        </text>
      </g>

      {/* reference numerals 20-26 */}
      <g aria-hidden="true">
        <path className={ui.leader} d={`M14,${y0 - 14} Q16,${y0 - 4} ${x0 + 3},${y0 + 3}`} />
        <text x={4} y={y0 - 18} className={ui.numeral} fontSize={13} data-structural="">
          20
        </text>
        <path className={ui.leader} d={`M${tick2 + 14},${y0 - 14} Q${tick2 + 6},${y0 - 8} ${tick2 + 1},${midY - 5}`} />
        <text x={tick2 + 12} y={y0 - 18} className={ui.numeral} fontSize={13} data-structural="">
          22
        </text>
        <path className={ui.leader} d={`M${score.x + score.w - 18},${boxY + boxH + 18} Q${score.x + score.w - 14},${boxY + boxH + 8} ${score.x + score.w - 10},${boxY + boxH + 2}`} />
        <text x={score.x + score.w - 34} y={boxY + boxH + 32} className={ui.numeral} fontSize={13} data-structural="">
          24
        </text>
        <path className={ui.leader} d={`M${shap.x + shap.w - 18},${boxY + boxH + 18} Q${shap.x + shap.w - 14},${boxY + boxH + 8} ${shap.x + shap.w - 10},${boxY + boxH + 2}`} />
        <text x={shap.x + shap.w - 34} y={boxY + boxH + 32} className={ui.numeral} fontSize={13} data-structural="">
          26
        </text>
      </g>
    </svg>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function ProjectFields({ p }: { p: Project }) {
  const L = content.projects.fieldLabels;
  return (
    <dl className={ui.pbr}>
      {p.problem ? <Field label={L.problem}>{p.problem}</Field> : null}
      <div>
        <dt>{L.built}</dt>
        {p.built.map((b) => (
          <dd key={b} className={ui.item}>
            {b}
          </dd>
        ))}
      </div>
      {p.role ? <Field label={L.role}>{p.role}</Field> : null}
      {p.result ? <Field label={L.result}>{p.result}</Field> : null}
      <Field label={L.stack}>{p.stack.join(" · ")}</Field>
      <Field label={L.links}>
        <ul className={s.links}>
          {p.links.map((l) => (
            <li key={l.href}>
              <a className={ui.tap} href={l.href} rel="noreferrer">
                {l.label}: {l.display}
              </a>
            </li>
          ))}
        </ul>
      </Field>
      {p.differently ? <Field label={L.differently}>{p.differently}</Field> : null}
      {p.notYet?.length ? (
        <div className={s.notYet}>
          <dt>{L.notYet}</dt>
          <dd>{p.notYet.map((t, i) => (i === 0 ? t.charAt(0).toUpperCase() + t.slice(1) : t)).join(" · ")}</dd>
        </div>
      ) : null}
    </dl>
  );
}

function ProjectHead({ p, featured }: { p: Project; featured?: boolean }) {
  return (
    <>
      <h3 id={`${p.id}-h`} className={featured ? s.h3Featured : s.h3}>
        {p.name}
      </h3>
      <p className={s.kind}>{p.kind}</p>
      {p.figures.length ? (
        <ul className={s.figures} aria-label={`${p.name} in numbers`}>
          {p.figures.map((f) => (
            <li key={f.label}>
              <span className={s.figN}>{f.n}</span> {f.label}
            </li>
          ))}
        </ul>
      ) : null}
      <Missing where={p.id} facts={p.missing} />
    </>
  );
}

function Strip({ index, p }: { index: number; p: Project }) {
  return (
    <div className={ui.strip}>
      <span data-structural="">Project {String(index + 1).padStart(2, "0")}</span>
      <span>{p.year}</span>
    </div>
  );
}

export function Work() {
  const w = content.projects;
  const [featured, ...rest] = w.projects;
  return (
    <Band id={w.id} tone="paper" labelledBy="work-h">
      <Missing where="work (left off the page)" facts={w.excluded.map((x) => `${x.name}: ${x.reason}`)} />
      <SectionHead
        kicker={w.kicker}
        sheet="Sheet 3 of 9"
        heading={w.heading}
        headingId="work-h"
        intro={<p>{w.intro}</p>}
        aside={
          /* GitHubPanel island: hidden unless the live fetch succeeds. Its numbers are
             live data, not FACTS claims, so the whole panel is data-structural. */
          <aside
            id="github-panel"
            className={cx(ui.card, s.gh)}
            hidden
            data-structural=""
            data-gh-user="niranjananitha"
            aria-labelledby="gh-h"
          >
            <div className={ui.strip}>
              <span id="gh-h">Live from GitHub · fetched on load</span>
            </div>
            <div className={s.ghBody} data-gh-body="" />
          </aside>
        }
      />

      <article id={featured.id} className={cx(ui.card, s.project)} aria-labelledby={`${featured.id}-h`}>
        <Strip index={0} p={featured} />
        <div className={cx(ui.cardBody, s.featuredBody)}>
          <div className={s.main}>
            <ProjectHead p={featured} featured />
            <ProjectFields p={featured} />
          </div>
          <figure className={cx(ui.fig, s.fig2)}>
            <Missing where={`${featured.id} FIG. 2`} facts={["names of the 9 claim workflow stages (the caption says they are not published here)"]} />
            <div className={ui.figHead}>
              <span data-structural="">FIG. 2</span>
              <span data-structural="">Drawing 2 of 4</span>
            </div>
            <div className={ui.figDraw}>
              <Fig2 />
            </div>
            <p
              className={ui.figReadout}
              data-fig-readout=""
              data-hint="Hover or touch stages 1–9 to inspect the workflow."
              data-structural=""
              hidden
              aria-live="polite"
            />
            <figcaption className={ui.figCap}>
              <b>
                <span data-structural="">FIG. 2</span> — Claim workflow
              </b>
              9 stages; stage names not published here. An audit entry is written at every transition.
            </figcaption>
            <NumeralKey
              items={[
                ["20", "Workflow stage"],
                ["22", "Audit entry at the transition"],
                ["24", "XGBoost fraud-risk score, 0–100"],
                ["26", "SHAP explanation of the score"],
              ]}
            />
          </figure>
        </div>
      </article>

      <div className={s.pair}>
        {rest.map((p, i) => (
          <article key={p.id} id={p.id} className={cx(ui.card, s.project)} aria-labelledby={`${p.id}-h`}>
            <Strip index={i + 1} p={p} />
            <div className={ui.cardBody}>
              <ProjectHead p={p} />
              <ProjectFields p={p} />
            </div>
          </article>
        ))}
      </div>
    </Band>
  );
}
