import { content } from "@/lib/content";
import { Missing, Note, cx, ui } from "./ui";
import s from "./Hero.module.css";

export const SHEETS = 9;

export function Hero() {
  const h = content.hero;
  const sheet = h.sheet.replace(/\bN\b/, String(SHEETS));
  return (
    <section id={h.id} className={s.hero} aria-labelledby="hero-h" data-hero="">
      <Missing where="hero" facts={content.site.missing} />
      <div className="wrap">
        <div className={ui.sheetHead}>
          <p className={s.status}>{h.status}</p>
          <p className={ui.sheetNo} data-structural="">
            {sheet}
          </p>
        </div>
        <div className={s.grid}>
          <div className={s.head}>
            <h1 id="hero-h" className={s.h1}>
              {/* Hyphenated words ("full-stack") never break at the hyphen. */}
              {h.heading.split(/(\S+-\S+)/).map((part, i) =>
                /-/.test(part) && !/\s/.test(part) ? (
                  <span key={i} className={s.nowrap}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h1>
            {h.note ? <Note>{h.note}</Note> : null}
          </div>
          <div className={s.text}>
            <p className={s.lede}>
              {h.lede.map((line, i) => (
                <span key={i} className={s.ledeLine}>
                  {line}
                </span>
              ))}
            </p>
            {/* Proof line: project, numbers and hackathon above the fold (FACTS only). */}
            <p className={s.proof}>
              {h.proof.map((p, i) => (
                <span key={p.href} className={s.proofItem}>
                  {i > 0 ? <span aria-hidden="true">{" · "}</span> : null}
                  <a href={p.href}>{p.text}</a>
                </span>
              ))}
            </p>
            <div className={s.ctas}>
              {h.ctas.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  download={c.download}
                  className={cx(ui.btn, ui.lg, c.variant === "primary" && ui.primary)}
                >
                  {c.label}
                </a>
              ))}
            </div>
            <p className={s.summary}>
              <a className={ui.tap} href={h.summaryLink.href} data-summary-open="" data-structural="">
                {h.summaryLink.label}
              </a>
              {/* Shown only once the islands have loaded (html.js) and never on touch screens. */}
              <span className={cx(s.hint, "kbd-hint")} data-structural="">
                {" · "}
                {h.summaryLink.hint.replace(/\s*Ctrl K$/, "")} <kbd data-kbd="">Ctrl K</kbd>
              </span>
            </p>
          </div>
          <dl className={s.inid}>
            {h.inid.map((r) => (
              <div key={r.label} className={s.inidRow}>
                <dt className={s.term}>
                  <span className={s.code} data-structural="">
                    {r.code}
                  </span>
                  <span className={s.label}>{r.label}</span>
                </dt>
                <dd className={s.value}>{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
