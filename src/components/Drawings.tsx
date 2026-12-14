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
        SPRING-DAMPER / DETAIL A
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
    <svg viewBox="0 0 700 380" className={className} fill="none" role="img" aria-label="Schematic: treadmill deck supported on spring-damper units, with piezoelectric sensors beneath the deck wired to a voltage monitoring circuit">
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

      {/* wiring: piezo → rectifier → capacitor → monitor */}
      <path d="M590 238 V286 H305 V300" stroke={accent} strokeWidth="1.2" strokeDasharray="4 4" />
      {[
        [250, "RECTIFIER"],
        [370, "CAPACITOR"],
        [490, "MONITOR + LCD"],
      ].map(([x, t], i) => (
        <g key={t as string}>
          <rect x={x as number} y="300" width="110" height="36" stroke={stroke} strokeWidth="1.1" />
          <text x={(x as number) + 55} y="322" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill={i === 2 ? stroke : mute}>
            {t}
          </text>
          {i < 2 && <path d={`M${(x as number) + 110} 318 h10`} stroke={accent} strokeWidth="1.2" />}
        </g>
      ))}
      <text x="60" y="360" fontFamily="IBM Plex Mono" fontSize="9" fill={mute} letterSpacing="1">SCHEMATIC ILLUSTRATION · NOT TO SCALE</text>
    </svg>
  );
}
