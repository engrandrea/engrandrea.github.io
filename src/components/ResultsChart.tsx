import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { results } from "../content";

// Ordered loads → one hue, light to dark (sequential).
const LOAD_COLORS = ["#A8C4AD", "#4F7A62", "#102A25"];

const W = 640;
const H = 360;
const M = { t: 28, r: 16, b: 44, l: 52 };
const PW = W - M.l - M.r;
const PH = H - M.t - M.b;
const MAX = 1.0;
const TICKS = [0, 0.25, 0.5, 0.75, 1.0];

export function ResultsChart() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<{ r: number; l: number } | null>(null);

  const groupW = PW / results.rows.length;
  const barW = Math.min(44, (groupW * 0.62) / results.loads.length);
  const gap = 2;
  const clusterW = barW * results.loads.length + gap * (results.loads.length - 1);
  const yOf = (v: number) => M.t + PH - (v / MAX) * PH;

  let peak = { r: 0, l: 0, v: 0 };
  results.rows.forEach((row, r) =>
    row.values.forEach((v, l) => {
      if (v > peak.v) peak = { r, l, v };
    }),
  );

  const barX = (r: number, l: number) => M.l + groupW * r + (groupW - clusterW) / 2 + l * (barW + gap);

  return (
    <figure className="w-full">
      {/* legend */}
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="label text-[10px] text-muted">Applied load</span>
        {results.loads.map((load, i) => (
          <span key={load} className="flex items-center gap-2 text-[13px] text-charcoal">
            <span className="h-3 w-3 rounded-[3px]" style={{ background: LOAD_COLORS[i] }} />
            {load}
          </span>
        ))}
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label="Grouped bar chart of average voltage output by walking speed and load. Output rises with both speed and load, peaking at 0.900 V for fast walking at 65 kg.">
          {/* grid + y axis */}
          {TICKS.map((t) => (
            <g key={t}>
              <line x1={M.l} x2={W - M.r} y1={yOf(t)} y2={yOf(t)} stroke="#252A27" strokeOpacity={t === 0 ? 0.35 : 0.08} />
              <text x={M.l - 10} y={yOf(t) + 4} textAnchor="end" fontSize="11" fontFamily="IBM Plex Mono" fill="#858B84">
                {t.toFixed(2)}
              </text>
            </g>
          ))}
          <text x={14} y={M.t + PH / 2} transform={`rotate(-90 14 ${M.t + PH / 2})`} textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#858B84" letterSpacing="1.5">
            AVG. VOLTAGE (V)
          </text>

          {results.rows.map((row, r) => (
            <g key={row.speed}>
              <text x={M.l + groupW * r + groupW / 2} y={H - 16} textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono" fill="#252A27" letterSpacing="1.5">
                {row.speed.toUpperCase()}
              </text>
              {row.values.map((v, l) => {
                const x = barX(r, l);
                const y = yOf(v);
                const h = Math.max(1, M.t + PH - y);
                const dim = hover && !(hover.r === r && hover.l === l);
                return (
                  <g key={l}>
                    <motion.path
                      d={roundedTop(x, y, barW, h, 4)}
                      fill={LOAD_COLORS[l]}
                      style={{ originY: `${M.t + PH}px`, opacity: dim ? 0.45 : 1, transition: "opacity .2s" }}
                      initial={reduce ? false : { scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15 + r * 0.12 + l * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* bigger invisible hit target */}
                    <rect
                      x={x - 1}
                      y={M.t}
                      width={barW + 2}
                      height={PH}
                      fill="transparent"
                      onPointerEnter={() => setHover({ r, l })}
                      onPointerLeave={() => setHover(null)}
                      tabIndex={0}
                      onFocus={() => setHover({ r, l })}
                      onBlur={() => setHover(null)}
                      aria-label={`${row.speed}, ${results.loads[l]}: ${v.toFixed(3)} V`}
                    />
                  </g>
                );
              })}
            </g>
          ))}

          {/* direct label for the peak only */}
          <g pointerEvents="none">
            <line
              x1={barX(peak.r, peak.l) + barW / 2}
              x2={barX(peak.r, peak.l) + barW / 2}
              y1={yOf(peak.v) - 6}
              y2={yOf(peak.v) - 20}
              stroke="#252A27"
              strokeWidth="1"
            />
            <text x={barX(peak.r, peak.l) + barW / 2} y={yOf(peak.v) - 26} textAnchor="end" fontSize="11" fontFamily="IBM Plex Mono" fill="#252A27">
              PEAK {peak.v.toFixed(3)} V
            </text>
          </g>
        </svg>

        {hover && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md bg-charcoal px-3 py-2 text-ivory shadow-lg"
            style={{
              left: `${((barX(hover.r, hover.l) + barW / 2) / W) * 100}%`,
              top: `${((yOf(results.rows[hover.r].values[hover.l]) - 10) / H) * 100}%`,
            }}
          >
            <div className="label text-[9px] text-ivory/60">
              {results.rows[hover.r].speed} · {results.loads[hover.l]}
            </div>
            <div className="mt-0.5 font-mono text-[14px]">{results.rows[hover.r].values[hover.l].toFixed(3)} V</div>
          </div>
        )}
      </div>
      <figcaption className="label mt-3 text-[10px] text-muted">Average voltage output from 30-second trials</figcaption>
    </figure>
  );
}

function roundedTop(x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, h, w / 2);
  return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`;
}
