import { User } from "lucide-react";
import { profile } from "../content";

/** Front face of the engineering ID card. */
export function IdCardFront({ compact = false, photo = profile.portrait, photoPos = "50% 38%" }: { compact?: boolean; photo?: string | null; photoPos?: string }) {
  return (
    <div className="flex h-full w-full flex-col bg-white p-5 text-charcoal sm:p-6">
      <div className="flex items-start justify-between">
        <div className="label text-[9px] text-muted">
          Engineering
          <br />
          Portfolio ID
        </div>
        <div className="label rounded-full bg-forest px-2 py-1 text-[9px] text-ivory">{profile.portfolioId}</div>
      </div>

      <div className={`relative mx-auto mt-4 w-full shrink-0 overflow-hidden bg-ivory ${compact ? "aspect-[4/3.4]" : "aspect-[4/4]"}`}>
        {photo ? (
          <img src={photo} alt={profile.fullName} className="h-full w-full object-cover" style={{ objectPosition: photoPos }} draggable={false} />
        ) : (
          <div className="hatch flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
            <User size={compact ? 34 : 44} strokeWidth={1} aria-hidden />
            <span className="label text-[8px]">Portrait placeholder</span>
          </div>
        )}
        <div className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-forest/50" />
        <div className="absolute right-2 top-2 h-3 w-3 border-r border-t border-forest/50" />
      </div>

      <div className={`display mt-4 text-forest ${compact ? "text-[22px]" : "text-[26px] sm:text-[28px]"}`}>
        Andrea Kate
        <br />
        Dinopol
      </div>
      <div className="label mt-2 text-[10px] text-charcoal">{profile.title}</div>

      <div className="mt-auto flex items-end justify-between border-t border-charcoal/10 pt-3">
        <div className="label text-[8.5px] leading-[1.7] text-muted">
          {!compact && profile.focus.map((f) => <div key={f}>{f}</div>)}
          {compact && <div>Mechanical · HVAC / MEP</div>}
          <div>{profile.location}</div>
        </div>
        <Barcode />
      </div>
    </div>
  );
}

/** Back face: shows when the card is flipped. */
export function IdCardBack() {
  return (
    <div className="blueprint-dark flex h-full w-full flex-col bg-forest p-6 text-ivory">
      <div className="label text-[9px] text-sage">Card holder / Details</div>
      <dl className="mt-5 space-y-4">
        {[
          ["Name", profile.fullName],
          ["Role", profile.title],
          ["Education", profile.degree],
          ["University", profile.university],
          ["Focus", profile.focus.join(" · ")],
          ["Based in", profile.location],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="label text-[8.5px] text-ivory/50">{k}</dt>
            <dd className="mt-1 text-[13px] leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex items-center justify-between border-t border-ivory/15 pt-3">
        <span className="label text-[8.5px] text-sage">{profile.portfolioId}</span>
        <span className="label text-[8.5px] text-ivory/50">Tap to flip</span>
      </div>
    </div>
  );
}

function Barcode() {
  const bars = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 1];
  return (
    <div className="flex h-7 items-stretch gap-[2px]" aria-hidden>
      {bars.map((w, i) => (
        <span key={i} className="bg-charcoal" style={{ width: w }} />
      ))}
    </div>
  );
}
