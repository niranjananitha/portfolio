import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { Band, Missing, NumeralKey, SectionHead, cx, ui } from "./ui";
import s from "./Experience.module.css";

type Entry = (typeof content.experience.entries)[number];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Aug 2024" -> months since year 0. Throws at build time on any other shape. */
function monthOf(d: string) {
  const [m, y] = d.split(" ");
  const i = MONTHS.indexOf(m);
  if (i < 0 || !/^\d{4}$/.test(y ?? "")) throw new Error(`education timeline: "${d}" is not "Mon YYYY"`);
  return Number(y) * 12 + i;
}

/** Education card: degree, key facts, and a timeline of what was built during the degree. */
function Education() {
  const ed = content.experience.education;
  const start = monthOf(ed.start);
  const span = monthOf(ed.end) - start;
  const at = (d: string) => `${Math.round(((monthOf(d) - start) / span) * 1000) / 10}%`;
  const marks = ed.milestones.map((m) => {
    const date = content.history.entries.find((h) => h.id === m.ref)!.date;
    return { ...m, date, at: at(date) };
  });
  // Solid rule up to the last milestone, dashed for what is still ahead.
  const done = marks.length ? marks[marks.length - 1].at : "0%";
  return (
    <article id={ed.id} className={cx(ui.card, s.edu)} aria-labelledby="education-h">
      <div className={ui.strip}>
        <span>
          {ed.kind} · {ed.dateLine}
        </span>
      </div>
      <div className={cx(ui.cardBody, s.eduBody)}>
        <div>
          <h3 id="education-h" className={s.degree}>
            {ed.degree}
          </h3>
          <p className={s.role}>{ed.school}</p>
        </div>
        <dl className={cx(ui.pbr, s.eduFacts)}>
          {ed.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className={s.track}>
          <p id="education-track" className={s.trackLabel}>
            {ed.timelineLabel}
          </p>
          <ol className={s.marks} aria-labelledby="education-track" style={{ "--done": done } as CSSProperties}>
            <li className={s.mark} style={{ "--at": "0%" } as CSSProperties}>
              <span className={s.markDate}>{ed.start}</span>
              <span className={s.markText}>{ed.startLabel}</span>
            </li>
            {marks.map((m) => (
              <li key={m.ref} className={s.mark} style={{ "--at": m.at } as CSSProperties}>
                <span className={s.markDate}>{m.date}</span>
                <a className={cx(ui.tap, s.markText)} href={`#${m.ref}`}>
                  {m.label}
                </a>
              </li>
            ))}
            <li className={cx(s.mark, s.markEnd)} style={{ "--at": "100%" } as CSSProperties}>
              <span className={s.markDate}>{ed.end}</span>
              <span className={s.markText}>{ed.endLabel}</span>
            </li>
          </ol>
        </div>
      </div>
    </article>
  );
}

/** FIG. 3: scope of the Student-module FRD (numerals 30–34). */
function Fig3({ e }: { e: Entry }) {
  const attrs = e.figures.find((f) => /attribute/i.test(f.label));
  const areas = e.figures.find((f) => /feature/i.test(f.label));
  const rows = [
    { y: 52, text: attrs ? `${attrs.n} ${attrs.label}` : "", info: "22 profile attributes specified in the Student-module FRD." },
    { y: 112, text: areas ? `${areas.n} ${areas.label}` : "", info: "11 feature areas defined in the Student-module FRD." },
    { y: 172, text: "full CRUD", info: "Full CRUD operations covered across the Student module." },
  ];
  return (
    <svg
      className={ui.svg}
      viewBox="0 0 320 236"
      role="img"
      aria-label={`Student module FRD: ${rows.map((r) => r.text).join(", ")}.`}
    >
      <rect x="12" y="12" width="236" height="212" className={s.module} />
      <text x="24" y="34" className={s.moduleTitle}>
        Student module
      </text>
      {rows.map((r) => (
        <g key={r.y} className={s.partNode} data-fig-node="" data-info={r.info}>
          <rect x="24" y={r.y} width="212" height="40" className={s.part} />
          <text x="36" y={r.y + 25} className={s.partText}>
            {r.text}
          </text>
        </g>
      ))}
      <g aria-hidden="true">
        {rows.map((r, i) => (
          <g key={r.y}>
            <path className={ui.leader} d={`M282,${r.y + 6} Q262,${r.y + 4} 240,${r.y + 20}`} />
            <text x="286" y={r.y + 10} className={ui.numeral} fontSize={13} data-structural="">
              {30 + i * 2}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Experience() {
  const x = content.experience;
  return (
    <Band id={x.id} tone="sheet" labelledBy="experience-h">
      <SectionHead kicker={x.kicker} sheet="Sheet 4 of 9" heading={x.heading} headingId="experience-h" />
      {x.entries.map((e) => {
        const attrs = e.figures.find((f) => /attribute/i.test(f.label));
        const areas = e.figures.find((f) => /feature/i.test(f.label));
        return (
          <div key={e.id} className={s.grid}>
            <article id={e.id} className={ui.card} aria-labelledby={`${e.id}-h`}>
              <Missing where={e.id} facts={e.missing} />
              <div className={ui.strip}>
                <span>{e.dateLine}</span>
              </div>
              <div className={ui.cardBody}>
                <h3 id={`${e.id}-h`} className={s.h3}>
                  {e.org}
                </h3>
                <p className={s.role}>{e.title}</p>
                <ul className={s.bullets}>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <dl className={cx(ui.pbr, s.meta)}>
                  <div>
                    <dt>Scope</dt>
                    <dd>{e.scope.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{e.stack.join(" · ")}</dd>
                  </div>
                </dl>
              </div>
            </article>
            <figure className={ui.fig}>
              <div className={ui.figHead}>
                <span data-structural="">FIG. 3</span>
                <span data-structural="">Drawing 3 of 4</span>
              </div>
              <div className={ui.figDraw}>
                <Fig3 e={e} />
              </div>
              <p
                className={ui.figReadout}
                data-fig-readout=""
                data-hint="Hover or touch a block to inspect the FRD scope."
                data-structural=""
                hidden
                aria-live="polite"
              />
              <figcaption className={ui.figCap}>
                <b>
                  <span data-structural="">FIG. 3</span> — Student-module FRD scope
                </b>
                Arohive, a multi-role platform.
              </figcaption>
              <NumeralKey
                items={[
                  ["30", attrs ? `${attrs.n} ${attrs.label}` : ""],
                  ["32", areas ? `${areas.n} ${areas.label}` : ""],
                  ["34", "full CRUD"],
                ]}
              />
            </figure>
          </div>
        );
      })}
      <Education />
    </Band>
  );
}
