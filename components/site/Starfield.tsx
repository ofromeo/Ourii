"use client"

import { useEffect, useRef } from "react"

/**
 * Starfield
 *
 * Renders as a FIXED, full-viewport layer behind the whole app. It is mounted
 * once in the root layout, which is what makes the effect appear on every page
 * without each page having to opt in.
 *
 * Two touches beyond a plain starfield:
 *  - scroll-velocity warp: scroll fast and the stars stretch into streaks,
 *    then ease back to a drift when you stop.
 *  - cursor parallax: the field leans very slightly toward the pointer.
 *
 * Fully disabled (static stars, no rAF loop) under prefers-reduced-motion.
 */

interface Star {
  x: number
  y: number
  z: number
  tint: string
  twinkleSpeed: number
  twinkleOffset: number
}

const MAX_DEPTH = 1600

// Most stars are white. A few carry brand tint so the field reads as "ours"
// rather than generic space, without turning into confetti.
const TINTS = [
  "255,255,255",
  "255,255,255",
  "255,255,255",
  "255,255,255",
  "255,255,255",
  "255,122,176", // rose
  "167,139,250", // violet
  "247,200,115", // gold
]

export default function Starfield({ count = 460 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let dpr = 1
    let stars: Star[] = []

    const makeStar = (z?: number): Star => ({
      x: (Math.random() - 0.5) * 2200,
      y: (Math.random() - 0.5) * 2200,
      z: z ?? Math.random() * MAX_DEPTH,
      tint: TINTS[Math.floor(Math.random() * TINTS.length)],
      twinkleSpeed: Math.random() * 0.022 + 0.006,
      twinkleOffset: Math.random() * Math.PI * 2,
    })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Thin the field on small screens - phones don't need 460 stars and the
      // battery cost is real.
      const target = width < 640 ? Math.round(count * 0.5) : count
      if (stars.length !== target) {
        stars = Array.from({ length: target }, () => makeStar())
      }

      ctx.fillStyle = "#05060f"
      ctx.fillRect(0, 0, width, height)
    }

    resize()
    window.addEventListener("resize", resize)

    // --- Static render for reduced-motion users -----------------------------
    if (reduceMotion) {
      const drawStatic = () => {
        ctx.fillStyle = "#05060f"
        ctx.fillRect(0, 0, width, height)
        const cx = width / 2
        const cy = height / 2
        for (const s of stars) {
          const scale = 420 / s.z
          const x = cx + s.x * scale
          const y = cy + s.y * scale
          if (x < 0 || x > width || y < 0 || y > height) continue
          const size = Math.max(0.5, (1 - s.z / MAX_DEPTH) * 2.4)
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${s.tint},${(1 - s.z / MAX_DEPTH) * 0.75 + 0.15})`
          ctx.fill()
        }
      }
      drawStatic()
      const staticResize = () => {
        resize()
        drawStatic()
      }
      window.removeEventListener("resize", resize)
      window.addEventListener("resize", staticResize)
      return () => window.removeEventListener("resize", staticResize)
    }

    // --- Animated field -----------------------------------------------------
    let raf = 0
    let tick = 0
    let paused = false

    // Warp: driven by how fast the user is scrolling, smoothed so it glides.
    let lastScrollY = window.scrollY
    let warpTarget = 0
    let warp = 0

    const onScroll = () => {
      const y = window.scrollY
      const delta = Math.abs(y - lastScrollY)
      lastScrollY = y
      // Cap so a flick of the trackpad doesn't blow the effect out.
      warpTarget = Math.min(delta * 0.55, 26)
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    // Pointer parallax, also smoothed.
    let pointerTargetX = 0
    let pointerTargetY = 0
    let pointerX = 0
    let pointerY = 0

    const onPointer = (e: PointerEvent) => {
      pointerTargetX = (e.clientX / window.innerWidth - 0.5) * 34
      pointerTargetY = (e.clientY / window.innerHeight - 0.5) * 34
    }
    window.addEventListener("pointermove", onPointer, { passive: true })

    // Don't burn CPU on a background tab.
    const onVisibility = () => {
      paused = document.hidden
      if (!paused) {
        lastScrollY = window.scrollY
        raf = requestAnimationFrame(draw)
      }
    }
    document.addEventListener("visibilitychange", onVisibility)

    function draw() {
      if (paused) return
      tick++

      // Ease warp toward its target, then bleed the target away so the field
      // settles back to a drift once scrolling stops.
      warp += (warpTarget - warp) * 0.09
      warpTarget *= 0.9

      pointerX += (pointerTargetX - pointerX) * 0.05
      pointerY += (pointerTargetY - pointerY) * 0.05

      // Lower alpha = longer trails. Trails lengthen as warp climbs.
      const fade = Math.max(0.09, 0.32 - warp * 0.009)
      ctx!.fillStyle = `rgba(5,6,15,${fade})`
      ctx!.fillRect(0, 0, width, height)

      const cx = width / 2 + pointerX
      const cy = height / 2 + pointerY
      const speed = 0.55 + warp

      for (const s of stars) {
        s.z -= speed

        if (s.z <= 1) {
          const fresh = makeStar(MAX_DEPTH)
          s.x = fresh.x
          s.y = fresh.y
          s.z = MAX_DEPTH
          s.tint = fresh.tint
        }

        const depth = 1 - s.z / MAX_DEPTH
        const scale = 420 / s.z
        const x = cx + s.x * scale
        const y = cy + s.y * scale

        if (x < -40 || x > width + 40 || y < -40 || y > height + 40) continue

        const size = Math.max(0.45, depth * 2.6)
        let alpha = depth * 0.85 + 0.12

        if (s.twinkleSpeed > 0.017) {
          alpha *= 0.72 + 0.28 * Math.sin(tick * s.twinkleSpeed + s.twinkleOffset)
        }

        // Streak. Length is a function of both depth and warp, so at rest the
        // field is dots and under fast scroll it becomes light-speed lines.
        const streak = depth * warp * 2.6
        if (streak > 0.6) {
          const prevScale = 420 / (s.z + speed * 3)
          ctx!.beginPath()
          ctx!.moveTo(cx + s.x * prevScale, cy + s.y * prevScale)
          ctx!.lineTo(x, y)
          ctx!.strokeStyle = `rgba(${s.tint},${alpha * 0.55})`
          ctx!.lineWidth = size * 0.85
          ctx!.lineCap = "round"
          ctx!.stroke()
        } else {
          ctx!.beginPath()
          ctx!.arc(x, y, size, 0, Math.PI * 2)
          ctx!.fillStyle = `rgba(${s.tint},${alpha})`
          ctx!.fill()
        }
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

      {/* Nebula wash - keeps the black from going flat. */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 22% 18%, rgba(255,61,139,0.13) 0%, transparent 60%)," +
            "radial-gradient(ellipse 60% 55% at 80% 70%, rgba(139,92,246,0.14) 0%, transparent 62%)," +
            "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(247,200,115,0.05) 0%, transparent 60%)",
        }}
      />

      {/* Vignette - pulls focus to the centre column. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 42%, rgba(3,4,10,0.82) 100%)",
        }}
      />
    </div>
  )
}
