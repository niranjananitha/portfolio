import type { ReactNode } from "react";
import s from "./ui.module.css";

export const ui = s;

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Emits `<!-- MISSING FACT: … -->` into the static HTML (inside an inert <template>). */
export function Missing({ facts, where }: { facts?: string[]; where: string }) {
  if (!facts?.length) return null;
  const html = facts.map((f) => `<!-- MISSING FACT: ${where}: ${f.replace(/--/g, "-")} -->`).join("");
  return <template data-missing="" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Full-bleed band with a .wrap inside. */
export function Band({
  id,
  tone,
  labelledBy,
  children,
  className,
  hidden,
  extra,
}: {
  id: string;
  tone: "paper" | "sheet";
  labelledBy: string;
  children: ReactNode;
  className?: string;
  hidden?: boolean;
  extra?: Record<string, string>;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(s.band, s[tone], className)} hidden={hidden} {...extra}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Sheet head row (kicker + "Sheet x of 9") followed by the H2 and intro. */
export function SectionHead({
  kicker,
  sheet,
  heading,
  headingId,
  intro,
  aside,
  headingStructural,
}: {
  kicker: string;
  sheet: string;
  heading: string;
  headingId: string;
  intro?: ReactNode;
  aside?: ReactNode;
  /** Plan headings such as "First 90 days" hold no FACTS claim. */
  headingStructural?: boolean;
}) {
  const head = (
    <header className={s.secHead}>
      <h2 id={headingId} data-structural={headingStructural ? "" : undefined}>
        {heading}
      </h2>
      {intro ? <div className={s.secIntro}>{intro}</div> : null}
    </header>
  );
  return (
    <>
      <div className={s.sheetHead}>
        <p className={s.kicker} data-structural="">
          {kicker}
        </p>
        <p className={s.sheetNo} data-structural="">
          {sheet}
        </p>
      </div>
      {aside ? (
        <div className={s.headRow}>
          {head}
          {aside}
        </div>
      ) : (
        head
      )}
    </>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className={s.note}>{children}</p>;
}

/** Numeral key under a figure: numerals are structural, meanings are facts. */
export function NumeralKey({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className={s.key}>
      {items.map(([n, meaning]) => (
        <div key={n} style={{ display: "contents" }}>
          <dt data-structural="">{n}</dt>
          <dd>{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
