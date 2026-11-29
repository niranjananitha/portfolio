import { content } from "@/lib/content";
import { Band, Note, NumeralKey, SectionHead, cx, ui } from "./ui";
import s from "./Fig1.module.css";

// Qualitative widths (DESIGN §4.8). They set order and rough size only;
// no values are printed anywhere.
const POS_WIDTHS = [120, 104, 80, 64, 56];
const FALLBACK = { large: 112, medium: 72, small: 56 } as const;
const NEG_WIDTH = 28;

type Bar = (typeof content.fig1.bars)[number];

function rows() {
  let pos = 0;
  return content.fig1.bars.map((b) => {
    const w = b.direction === "-" ? NEG_WIDTH : (POS_WIDTHS[pos++] ?? FALLBACK[b.magnitude]);
    return { ...b, w };
  });
}

function accessibleName(b: Bar) {
  return b.direction === "-" ? `${b.label}, counts against. ${b.evidence}` : `${b.label}. ${b.evidence}`;
}

type Layout = {
  key: "wide" | "narrow";
  width: number;
  rowH: number;
  top: number;
  base: number;
  scale: number; // bar width multiplier
  barH: number;
  font: number;
};

const WIDE: Layout = { key: "wide", width: 960, rowH: 56, top: 16, base: 440, scale: 1, barH: 28, font: 18 };
const NARROW: Layout = { key: "narrow", width: 320, rowH: 80, top: 16, base: 40, scale: 0.5, barH: 24, font: 16 };

function Waterfall({ L }: { L: Layout }) {
  const data = rows();
  const n = data.length + 2; // base row + bars + output row
  const axisY = L.top + n * L.rowH + 8;
  const height = axisY + (L.key === "wide" ? 32 : 48);
  const wide = L.key === "wide";
  const hatch = `hatch-${L.key}`;

  // Row geometry: wide = label left of bar, narrow = label above bar.
  const rowY = (i: number) => L.top + i * L.rowH;
  const barY = (i: number) => (wide ? rowY(i) + (L.rowH - L.barH) / 2 : rowY(i) + 36);
  const labelX = wide ? 368 : 16;
  const labelY = (i: number) => (wide ? rowY(i) + L.rowH / 2 + 6 : rowY(i) + 24);
  const anchor = wide ? "end" : "start";

  let x = L.base;
  const bars = data.map((b, idx) => {
    const i = idx + 1;
    const w = b.w * L.scale;
    const start = x;
    const end = b.direction === "-" ? x - w : x + w;
    x = end;
    return { ...b, i, start, end, w };
  });
  const out = x;
  const outRow = n - 1;
  const negBar = bars.find((b) => b.direction === "-");

  const numX = wide ? 912 : 300;
  const leader = (fx: number, fy: number, tx: number, ty: number) => {
    const ex = tx + (fx > tx ? 4 : -4);
    const mx = fx - Math.min(28, Math.abs(fx - ex) * 0.3);
    return `M${fx},${fy} Q${mx},${fy} ${ex},${ty}`;
  };
  const baseMidY = barY(0) + L.barH / 2;
  const outMidY = barY(outRow) + L.barH / 2;

  return (
    <svg
      className={cx(s.svg, wide ? s.wide : s.narrow)}
      viewBox={`0 0 ${L.width} ${height}`}
      role="group"
      aria-labelledby="fig1-cap"
    >
      <defs>
        <pattern id={hatch} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className={s.hatchLine} />
        </pattern>
      </defs>

      {/* baseline at "Average fresher" */}
      {wide ? (
        <line x1={L.base} y1={rowY(0) + 4} x2={L.base} y2={axisY} className={s.baseline} />
      ) : (
        Array.from({ length: n }, (_, i) => (
          <line key={i} x1={L.base} y1={barY(i) - 4} x2={L.base} y2={i === n - 1 ? axisY : barY(i) + L.barH + 8} className={s.baseline} />
        ))
      )}

      {/* 10: base row */}
      <g>
        <text x={labelX} y={labelY(0)} textAnchor={anchor} className={s.label} fontSize={L.font}>
          {content.fig1.base}
        </text>
        <line x1={L.base} y1={barY(0)} x2={L.base} y2={barY(0) + L.barH} className={s.tick} />
      </g>

      {bars.map((b) => {
        const left = Math.min(b.start, b.end);
        const neg = b.direction === "-";
        const next = b.i + 1;
        return (
          <a
            key={b.id}
            href={`#${b.anchor}`}
            aria-label={accessibleName(b)}
            className={s.row}
            data-fig1-row=""
            data-evidence={`${neg ? "Counts against. " : ""}${b.evidence}`}
          >
            <rect className={s.hit} x="1" y={rowY(b.i) + 1} width={L.width - 2} height={L.rowH - 2} />
            <text x={labelX} y={labelY(b.i)} textAnchor={anchor} className={s.label} fontSize={L.font}>
              {neg ? "− " : ""}
              {b.label}
            </text>
            <rect
              className={neg ? s.neg : s.bar}
              data-bar={neg ? "neg" : "pos"}
              style={{ ["--i" as string]: b.i - 1 }}
              x={left}
              y={barY(b.i)}
              width={b.w}
              height={L.barH}
              fill={neg ? `url(#${hatch})` : undefined}
            />
            {/* connector to the next row's start */}
            <line
              x1={b.end}
              y1={barY(b.i) + L.barH}
              x2={b.end}
              y2={barY(next)}
              className={s.connector}
              data-connector=""
            />
          </a>
        );
      })}

      {/* 14: output row */}
      <g>
        <text x={labelX} y={labelY(outRow)} textAnchor={anchor} className={s.output} fontSize={L.font + 2}>
          {content.fig1.output}
        </text>
        <line x1={L.base} y1={outMidY} x2={out} y2={outMidY} className={s.outLine} />
        <line x1={out} y1={barY(outRow)} x2={out} y2={barY(outRow) + L.barH} className={s.tick} />
      </g>

      {/* axis */}
      <line x1={wide ? 400 : 16} y1={axisY} x2={wide ? 920 : 304} y2={axisY} className={s.axis} />
      <text x={wide ? 400 : 16} y={axisY + 22} className={s.axisWord} fontSize={14}>
        less likely
      </text>
      <text x={wide ? 920 : 304} y={axisY + 22} textAnchor="end" className={s.axisWord} fontSize={14}>
        more likely
      </text>

      {/* reference numerals 10, 12, 14 with leader lines */}
      <g aria-hidden="true">
        <path className={ui.leader} d={leader(numX - 4, baseMidY - 10, L.base, baseMidY)} />
        <text x={numX} y={baseMidY - 6} className={ui.numeral} fontSize={14} data-structural="">
          10
        </text>
        {negBar ? (
          <>
            <path
              className={ui.leader}
              d={leader(numX - 4, barY(negBar.i) - 2, Math.max(negBar.start, negBar.end), barY(negBar.i) + L.barH / 2)}
            />
            <text x={numX} y={barY(negBar.i) + 2} className={ui.numeral} fontSize={14} data-structural="">
              12
            </text>
          </>
        ) : null}
        <path className={ui.leader} d={leader(numX - 4, outMidY - 10, out, outMidY)} />
        <text x={numX} y={outMidY - 6} className={ui.numeral} fontSize={14} data-structural="">
          14
        </text>
      </g>
    </svg>
  );
}

export function Fig1() {
  const f = content.fig1;
  const neg = f.bars.find((b) => b.direction === "-");
  return (
    <Band id={f.id} tone="sheet" labelledBy="fig1-h">
      <SectionHead kicker={f.kicker} sheet="Sheet 2 of 9" heading={f.heading} headingId="fig1-h" intro={<p>{f.intro}</p>} />
      <div className={s.layout}>
        <figure className={cx(ui.fig, s.fig)}>
          <div className={ui.figHead}>
            <span data-structural="">FIG. 1</span>
            <span data-structural="">Drawing 1 of 4</span>
          </div>
          <div className={ui.figDraw} data-fig1="">
            <Waterfall L={WIDE} />
            <Waterfall L={NARROW} />
          </div>
          {/* Filled by the ShapWaterfall island on hover/focus. Empty and hidden without JS. */}
          <p className={ui.figReadout} data-fig1-readout="" data-hint="Hover or focus a bar to read its evidence." hidden aria-live="polite" />
          <figcaption id="fig1-cap" className={ui.figCap}>
            <b>
              <span data-structural="">FIG. 1</span> — {f.heading}
            </b>
            {f.caption}
          </figcaption>
          <NumeralKey
            items={[
              ["10", f.base],
              ["12", neg ? neg.label : ""],
              ["14", f.output],
            ]}
          />
        </figure>
        {f.note ? (
          <div className={s.rail}>
            <Note>{f.note}</Note>
          </div>
        ) : null}
      </div>
    </Band>
  );
}
