"use client"

import { useEffect, useRef, useState } from "react"

type Props = {
  end: number
  prefix?: string
  suffix?: string
  duration?: number // en millisecondes
}

export default function AnimatedCounter({ end, prefix = "", suffix = "", duration = 2000 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respecte les utilisateurs qui désactivent les animations
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(end)
      return
    }

    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect() // l'animation ne se joue qu'une seule fois

        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3) // ralentit vers la fin
          setCount(Math.round(eased * end))
          if (progress < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [end, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count}
      {suffix}
    </span>
  )
}