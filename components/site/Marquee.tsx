"use client"

/**
 * Infinite horizontal ticker. The list is rendered twice and translated -50%,
 * which makes the loop seamless without measuring anything.
 */
export default function Marquee({
  items,
  duration = 42,
  reverse = false,
}: {
  items: string[]
  duration?: number
  reverse?: boolean
}) {
  const doubled = [...items, ...items]

  return (
    <div
      className="group relative flex overflow-hidden py-1"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <div
        className="animate-marquee flex shrink-0 items-center gap-10 pr-10"
        style={{
          ["--marquee-duration" as string]: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className="font-display text-2xl whitespace-nowrap text-ink/75 md:text-3xl">
              {item}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-rose/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
