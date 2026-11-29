// §4 Claims, §5 Materials and methods, §6 Prosecution history.
import { getImageProps } from "next/image";
import { content } from "@/lib/content";
import { Band, Missing, SectionHead, cx, ui } from "./ui";
import s from "./Record.module.css";

function targetText(id: string) {
  return content.targetLabel(id).label;
}

export function Claims() {
  const c = content.claims;
  return (
    <Band id={c.id} tone="paper" labelledBy="claims-h">
      <SectionHead kicker={c.kicker} sheet="Sheet 5 of 9" heading={c.heading} headingId="claims-h" intro={<p>{c.intro}</p>} />
      <p className={s.claimsLead}>{c.preamble}</p>
      <ol className={s.claims}>
        {c.claims.map((cl) => (
          <li key={cl.id} id={cl.id} className={cl.dependsOn !== null ? s.dependent : undefined}>
            <span className={s.claimNo} data-structural="">
              {cl.number}.
            </span>
            <p className={s.claimText}>
              {cl.text}{" "}
              {/* Inline, at body line height: no taller line boxes (WCAG 2.5.8 inline exemption). */}
              {cl.evidenceNote ? (
                <span className={s.evidence}>
                  {cl.evidenceNote} · <a href={`#${cl.evidence}`}>listed in {keepTogether(targetText(cl.evidence))}</a>
                </span>
              ) : (
                <a className={s.evidence} href={`#${cl.evidence}`}>
                  Evidence: {keepTogether(targetText(cl.evidence))}
                </a>
              )}
            </p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/** Short evidence names (e.g. "Aegis ClaimAssist") never break across lines; long ones may wrap. */
function keepTogether(label: string) {
  return label.length <= 24 ? label.replace(/ /g, " ") : label;
}

export function Materials() {
  const m = content.skills;
  const relLabel = { used: m.usedInLabel, certified: m.certifiedLabel, course: m.courseLabel } as const;
  return (
    <Band id={m.id} tone="sheet" labelledBy="materials-h">
      <SectionHead kicker={m.kicker} sheet="Sheet 6 of 9" heading={m.heading} headingId="materials-h" intro={<p>{m.intro}</p>} />
      <div className={s.skills}>
        {m.groups.map((g) => (
          <div key={g.id} id={g.id} className={s.skill}>
            <h3 className={s.groupName}>{g.name}</h3>
            <dl className={s.tools}>
              {g.items.map((i) => (
                <div key={i.id} id={i.id} className={s.tool}>
                  <dt>{i.name}</dt>
                  <dd>
                    <span className={s.usedLabel}>{relLabel[i.relation]}</span>
                    <ul>
                      {i.usedIn.map((u) => (
                        <li key={u}>
                          <a className={ui.tap} href={`#${u}`}>
                            {content.targetLabel(u).label}
                          </a>
                        </li>
                      ))}
                    </ul>
                    {i.basis ? <span className={s.basis}>({i.basis})</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Band>
  );
}

export function History() {
  const h = content.history;
  return (
    <Band id={h.id} tone="paper" labelledBy="history-h">
      <SectionHead kicker={h.kicker} sheet="Sheet 7 of 9" heading={h.heading} headingId="history-h" intro={<p>{h.intro}</p>} />
      <ol className={s.history}>
        {h.entries.map((e) => (
          <li key={e.id} id={e.id}>
            <Missing where={e.id} facts={e.missing} />
            <span className={s.date}>{e.date}</span>
            <span className={s.kind}>{e.kind}</span>
            <p className={s.entry}>
              {/* Title on its own line; the hidden colon keeps screen readers from running it into the body. */}
              <strong className={s.title}>{e.title}</strong>
              <span className="visually-hidden">: </span>
              <span className={s.body}>{e.body}</span>
              {e.link ? (
                <>
                  {" "}
                  <a className={s.see} href={`#${e.link}`}>
                    See {targetText(e.link)}
                  </a>
                </>
              ) : null}
            </p>
            {e.figure ? (
              <figure className={cx(ui.fig, s.figure)}>
                <div className={ui.figHead}>
                  <span data-structural="">FIG. 4</span>
                  <span data-structural="">Drawing 4 of 4</span>
                </div>
                <div className={ui.figDraw}>
                  {/* getImageProps: next/image sizing without a client component */}
                  {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                  <img
                    {...getImageProps({
                      src: e.figure.src,
                      alt: e.figure.alt,
                      width: e.figure.width,
                      height: e.figure.height,
                      loading: "lazy",
                      sizes: "(min-width: 900px) 760px, 100vw",
                    }).props}
                  />
                  <canvas className={s.cloud} data-chair-cloud hidden role="img" aria-label={e.figure.alt} />
                  <button type="button" className={cx(ui.btn, s.cloudToggle)} data-chair-toggle aria-pressed="false" hidden>
                    Pause rotation
                  </button>
                </div>
                <p
                  className={ui.figReadout}
                  data-fig4-readout=""
                  data-hint="Hover or touch the drawing to tilt the 3D molecular view."
                  data-structural=""
                  hidden
                  aria-live="polite"
                />
                <figcaption className={ui.figCap}>
                  <b>
                    <span data-structural="">FIG. 4</span> — Registered design
                  </b>
                  {e.figure.caption}
                </figcaption>
              </figure>
            ) : null}
          </li>
        ))}
      </ol>
    </Band>
  );
}
