import { ImageIcon } from "lucide-react";

/**
 * Shows a picture if `src` is set; otherwise a clearly marked placeholder
 * telling you which picture belongs here.
 */
export function ImageSlot({
  src,
  alt,
  hint,
  className = "",
  dark = false,
  onOpen,
}: {
  src: string | null | undefined;
  alt: string;
  hint?: string;
  className?: string;
  dark?: boolean;
  onOpen?: () => void;
}) {
  if (src) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className={`group relative block overflow-hidden ${onOpen ? "cursor-zoom-in" : "cursor-default"} ${className}`}
        aria-label={onOpen ? `View larger: ${alt}` : alt}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </button>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Placeholder for ${alt}`}
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden text-center ${
        dark ? "border border-ivory/15 text-ivory/55" : "hatch border border-charcoal/10 text-muted"
      } ${className}`}
    >
      <ImageIcon size={22} strokeWidth={1.25} aria-hidden />
      <span className="label max-w-[80%] leading-relaxed">{alt}</span>
      {hint && <span className="label text-[9px] opacity-70">{hint}</span>}
    </div>
  );
}
