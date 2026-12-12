import { motion, useReducedMotion } from "framer-motion";

/* Engineering-drawing style line art. Pure SVG: sharp at any size, no files to load. */

const ink = "#252A27";

/** Coil spring around a damper — compresses gently on a loop. */
export function SpringDamper({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const coils = 9;
  const top = 70;
  const h = 170;
  const pts: string[] = [];
  for (let i = 0; i <= coils * 2; i++) {
    const y = top + (h / (coils * 2)) * i;
    const x = i % 2 === 0 ? 40 : 120;
    pts.push(`${x},${y}`);
  }
  return (
    <svg viewBox="0 0 220 330" className={className} fill="none" aria-hidden>
      {/* top plate */}
      <rect x="25" y="52" width="110" height="10" fill="#F2F0E9" stroke={ink} strokeWidth="1.4" />
      <motion.g
        style={{ originY: "62px", originX: "80px" }}
        animate={reduce ? undefined : { scaleY: [1, 0.86, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* damper body */}
        <rect x="64" y="70" width="32" height="120" fill="#A8C4AD" fillOpacity="0.35" stroke={ink} strokeWidth="1.2" />
        <line x1="80" y1="190" x2="80" y2="240" stroke={ink} strokeWidth="2.5" />
        {/* coil */}
        <polyline points={pts.join(" ")} stroke="#102A25" strokeWidth="2.2" strokeLinejoin="round" />
      </motion.g>
      {/* base plate */}
      <rect x="25" y="240" width="110" height="10" fill="#F2F0E9" stroke={ink} strokeWidth="1.4" />
      <line x1="15" y1="258" x2="145" y2="258" stroke={ink} strokeWidth="1" />
      {[...Array(9)].map((_, i) => (
        <line key={i} x1={20 + i * 14} y1="258" x2={12 + i * 14} y2="268" stroke={ink} strokeWidth="0.8" />
      ))}
      {/* dimension line */}
      <line x1="165" y1="62" x2="165" y2="240" stroke="#858B84" strokeWidth="0.8" />
      <line x1="158" y1="62" x2="172" y2="62" stroke="#858B84" strokeWidth="0.8" />
      <line x1="158" y1="240" x2="172" y2="240" stroke="#858B84" strokeWidth="0.8" />
      <text x="178" y="155" fontFamily="IBM Plex Mono" fontSize="9" fill="#858B84" transform="rotate(90 178 155)">
        k · c
      </text>
      {/* load arrow */}
      <line x1="80" y1="8" x2="80" y2="44" stroke="#102A25" strokeWidth="1.4" />
      <path d="M74 36 L80 46 L86 36" stroke="#102A25" strokeWidth="1.4" />
      <text x="90" y="22" fontFamily="IBM Plex Mono" fontSize="9" fill="#252A27">
        F(t)
      </text>
      <text x="25" y="300" fontFamily="IBM Plex Mono" fontSize="8.5" fill="#858B84" letterSpacing="1.5">
        SPRING–DAMPER / DETAIL A
      </text>
    </svg>
  );
}

/**
 * Simplified side-view schematic of the treadmill concept.
 * It is an illustration, not a thesis drawing — replace with real CAD when available.
 */
export function TreadmillSchematic({ className = "", light = true }: { className?: string; light?: boolean }) {
  const reduce = useReducedMotion();
  const stroke = light ? "#F2F0E9" : ink;
  const accent = "#A8C4AD";
  const mute = light ? "rgba(242,240,233,0.55)" : "#858B84";
  const springs = [120, 260, 400, 540];
  return (
    <svg viewBox="0 0 700 380" className={className} fill="none" role="img" aria-label="Schematic: treadmill deck supported on spring-damper units, with piezoelectric sensors beneath the deck wired to an Arduino for voltage monitoring">
      {/* footfall */}
      <motion.g
        animate={reduce ? undefined : { y: [0, 14, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M300 30 h70 q14 0 14 14 v6 h-98 v-6 q0-14 14-14z" stroke={stroke} strokeWidth="1.4" />
        <line x1="335" y1="64" x2="335" y2="96" stroke={accent} strokeWidth="1.6" />
        <path d="M329 88 L335 98 L341 88" stroke={accent} strokeWidth="1.6" />
      </motion.g>
      <text x="395" y="58" fontFamily="IBM Plex Mono" fontSize="10" fill={mute} letterSpacing="1">FOOTFALL IMPACT</text>

      {/* belt + deck */}
      <motion.g
        animate={reduce ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="60" y="108" width="560" height="14" rx="7" stroke={stroke} strokeWidth="1.4" />
        <circle cx="67" cy="115" r="7" stroke={stroke} strokeWidth="1.2" />
        <circle cx="613" cy="115" r="7" stroke={stroke} strokeWidth="1.2" />
        <rect x="70" y="126" width="540" height="10" stroke={stroke} strokeWidth="1.2" />
      </motion.g>

      {/* spring-damper units */}
      {springs.map((x) => (
        <g key={x}>
          <motion.g
            style={{ originY: "150px" }}
            animate={reduce ? undefined : { scaleY: [1, 0.9, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x={x - 6} y="160" width="12" height="60" stroke={stroke} strokeWidth="1" />
            <polyline
              points={[...Array(11)].map((_, i) => `${x + (i % 2 ? 16 : -16)},${150 + i * 7.2}`).join(" ")}
              stroke={stroke}
              strokeWidth="1.5"
            />
          </motion.g>
          <rect x={x - 22} y="222" width="44" height="5" fill={stroke} fillOpacity="0.15" stroke={stroke} strokeWidth="1" />
          {/* piezo discs under each spring */}
          {[-14, 0, 14].map((dx) => (
            <ellipse key={dx} cx={x + dx} cy="232" rx="6" ry="2.6" fill={accent} />
          ))}
          <rect x={x - 24} y="236" width="48" height="6" stroke={stroke} strokeWidth="1" />
        </g>
      ))}
      <line x1="40" y1="246" x2="640" y2="246" stroke={stroke} strokeWidth="1.2" />
      {[...Array(30)].map((_, i) => (
        <line key={i} x1={46 + i * 20} y1="246" x2={38 + i * 20} y2="256" stroke={mute} strokeWidth="0.7" />
      ))}
      <text x="60" y="276" fontFamily="IBM Plex Mono" fontSize="10" fill={mute} letterSpacing="1">4 SPRINGS · 9 PIEZO DISCS EACH</text>

      {/* wiring: piezo → rectifier → capacitor → arduino */}
      <path d="M590 238 V286 H305 V300" stroke={accent} strokeWidth="1.2" strokeDasharray="4 4" />
      {[
        [250, "RECTIFIER"],
        [370, "CAPACITOR"],
        [490, "ARDUINO + LCD"],
      ].map(([x, t], i) => (
        <g key={t as string}>
          <rect x={x as number} y="300" width="110" height="36" stroke={stroke} strokeWidth="1.1" />
          <text x={(x as number) + 55} y="322" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill={i === 2 ? stroke : mute}>
            {t}
          </text>
          {i < 2 && <path d={`M${(x as number) + 110} 318 h10`} stroke={accent} strokeWidth="1.2" />}
        </g>
      ))}
      <text x="60" y="360" fontFamily="IBM Plex Mono" fontSize="9" fill={mute} letterSpacing="1">SCHEMATIC ILLUSTRATION — NOT TO SCALE</text>
    </svg>
  );
}

/* ---------------- Upcoming project drawings ---------------- */

export function ProjectDrawing({ kind, className = "" }: { kind: "pump" | "exchanger" | "fan" | "duct"; className?: string }) {
  const s = { stroke: "currentColor", strokeWidth: 1.3, fill: "none" } as const;
  if (kind === "pump") {
    // volute casing + impeller
    return (
      <svg viewBox="0 0 300 220" className={className} aria-hidden>
        <path {...s} d="M150 40 C 215 40 250 80 250 120 C 250 170 205 195 150 195 C 100 195 62 162 62 120 C 62 82 95 58 135 55 L 135 18 L 175 18 L 175 42" />
        <circle {...s} cx="150" cy="122" r="48" />
        <circle {...s} cx="150" cy="122" r="10" />
        {[...Array(7)].map((_, i) => {
          const a = (i / 7) * Math.PI * 2;
          const x1 = 150 + Math.cos(a) * 12;
          const y1 = 122 + Math.sin(a) * 12;
          const x2 = 150 + Math.cos(a + 0.7) * 44;
          const y2 = 122 + Math.sin(a + 0.7) * 44;
          return <path key={i} {...s} d={`M${x1} ${y1} Q ${150 + Math.cos(a + 0.2) * 34} ${122 + Math.sin(a + 0.2) * 34} ${x2} ${y2}`} />;
        })}
        <line {...s} strokeDasharray="6 4" x1="150" y1="60" x2="150" y2="210" strokeWidth={0.7} />
        <line {...s} strokeDasharray="6 4" x1="80" y1="122" x2="270" y2="122" strokeWidth={0.7} />
      </svg>
    );
  }
  if (kind === "exchanger") {
    return (
      <svg viewBox="0 0 300 220" className={className} aria-hidden>
        <rect {...s} x="45" y="70" width="210" height="80" rx="40" />
        <line {...s} x1="70" y1="66" x2="70" y2="154" />
        <line {...s} x1="230" y1="66" x2="230" y2="154" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} {...s} strokeWidth={0.9} x1="70" y1={86 + i * 12} x2="230" y2={86 + i * 12} />
        ))}
        {[105, 150, 195].map((x, i) => (
          <line key={x} {...s} x1={x} y1={i % 2 ? 110 : 70} x2={x} y2={i % 2 ? 150 : 110} strokeWidth={2} />
        ))}
        <path {...s} d="M95 70 V40 M205 150 V180" />
        <path {...s} d="M89 48 L95 38 L101 48" />
        <path {...s} d="M199 172 L205 182 L211 172" />
        <path {...s} d="M45 110 H15 M285 110 H255" />
        <text x="20" y="102" fontFamily="IBM Plex Mono" fontSize="8" fill="currentColor">TUBE</text>
        <text x="100" y="34" fontFamily="IBM Plex Mono" fontSize="8" fill="currentColor">SHELL</text>
      </svg>
    );
  }
  if (kind === "fan") {
    return (
      <svg viewBox="0 0 300 220" className={className} aria-hidden>
        <path {...s} d="M150 30 C 210 30 245 70 245 115 C 245 165 200 195 150 195 C 100 195 60 160 60 112 C 60 70 92 42 130 36 L 245 36 L 245 70" />
        <circle {...s} cx="150" cy="114" r="55" />
        <circle {...s} cx="150" cy="114" r="30" />
        {[...Array(24)].map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <line
              key={i}
              {...s}
              strokeWidth={0.9}
              x1={150 + Math.cos(a) * 30}
              y1={114 + Math.sin(a) * 30}
              x2={150 + Math.cos(a - 0.25) * 55}
              y2={114 + Math.sin(a - 0.25) * 55}
            />
          );
        })}
        <path {...s} d="M255 53 H290 M282 47 L290 53 L282 59" />
      </svg>
    );
  }
  // duct
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden>
      <path {...s} d="M20 60 H150 Q 180 60 180 90 V190" />
      <path {...s} d="M20 90 H140 Q 150 90 150 100 V190" />
      <path {...s} d="M180 110 L 210 100 H 280" />
      <path {...s} d="M180 140 L 210 125 H 280" />
      <path {...s} d="M150 150 H110 V200 M110 175 H60 V200" strokeWidth={0.9} />
      {[60, 100, 230, 270].map((x) => (
        <line key={x} {...s} x1={x > 200 ? x : x} y1={x > 200 ? 98 : 56} x2={x} y2={x > 200 ? 128 : 94} strokeWidth={0.6} />
      ))}
      <path {...s} strokeDasharray="4 4" strokeWidth={0.8} d="M30 75 H130 Q165 75 165 110 V180" />
      <path {...s} strokeWidth={0.8} d="M158 170 L165 182 L172 170" />
    </svg>
  );
}
