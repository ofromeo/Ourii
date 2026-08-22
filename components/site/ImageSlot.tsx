import Image from "next/image"

/**
 * ImageSlot
 *
 * Every spot on the site that wants a photo uses this. While `src` is empty it
 * renders a labelled placeholder telling you exactly what to drop in and at
 * what size. Fill the slot by dropping the file into /public/images and adding
 * a `src` prop - nothing else changes.
 *
 *   <ImageSlot id="hero" ... />                    -> placeholder
 *   <ImageSlot id="hero" src="/images/hero.jpg" /> -> real photo
 *
 * The placeholder is styled to look deliberate rather than broken, so the site
 * is still presentable if you ship before every photo is in.
 */

export interface ImageSlotProps {
  /** Short label shown on the placeholder, e.g. "Founder portrait". */
  label: string
  /** Guidance for what belongs here. */
  hint?: string
  /** Recommended pixel size, e.g. "1200 x 1500". */
  size?: string
  /** Suggested filename under /public/images. */
  filename?: string
  /** Set this to swap the placeholder for a real image. */
  src?: string
  /** Alt text for the real image. Required once `src` is set. */
  alt?: string
  /** Tailwind aspect ratio class. Defaults to 4/5 portrait. */
  aspect?: string
  className?: string
  priority?: boolean
}

export default function ImageSlot({
  label,
  hint,
  size,
  filename,
  src,
  alt,
  aspect = "aspect-4/5",
  className = "",
  priority = false,
}: ImageSlotProps) {
  if (src) {
    return (
      <div
        className={`relative ${aspect} overflow-hidden rounded-[var(--radius-card)] border border-white/10 ${className}`}
      >
        <Image
          src={src}
          alt={alt ?? label}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        {/* Keeps photos sitting in the same tonal world as the starfield. */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-void/70 via-transparent to-transparent" />
      </div>
    )
  }

  return (
    <div
      className={`relative ${aspect} overflow-hidden rounded-[var(--radius-card)] border border-dashed border-white/18 bg-surface/40 ${className}`}
    >
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 11px)",
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255,61,139,0.14), transparent 55%), radial-gradient(circle at 75% 80%, rgba(139,92,246,0.14), transparent 55%)",
        }}
      />

      <div className="relative flex h-full flex-col items-center justify-center gap-2.5 p-6 text-center">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-rose-soft/80"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <circle cx="8.5" cy="8.5" r="1.6" />
          <path d="m21 15-4.5-4.5L7 20" />
        </svg>

        <p className="font-mono text-[0.62rem] tracking-[0.2em] text-rose-soft/85 uppercase">
          Add photo
        </p>
        <p className="text-sm font-medium text-ink/90">{label}</p>
        {hint && <p className="max-w-[26ch] text-xs leading-relaxed text-muted">{hint}</p>}

        {(size || filename) && (
          <div className="mt-1.5 space-y-0.5 font-mono text-[0.6rem] text-faint">
            {size && <p>{size}px</p>}
            {filename && <p className="text-faint/80">/public/images/{filename}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
