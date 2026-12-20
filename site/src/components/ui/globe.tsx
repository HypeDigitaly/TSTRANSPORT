"use client"

/**
 * Globe – rotující 3D glóbus (21st.dev / Magic UI „Globe“), přepsaný na cobe v2.
 *
 * cobe v2 už nemá `onRender`: snímek se kreslí voláním `globe.update()`, takže
 * smyčku řídíme sami – běží jen tehdy, když je glóbus na obrazovce a karta je vidět
 * (šetří baterii i GPU). S prefers-reduced-motion se sám neotáčí, jen jde táhnout.
 *
 * Táhnutí: vodorovně otáčí glóbus, svislý pohyb nechá stránku scrollovat (touch-action: pan-y).
 *
 * Telefony/tablety: během scrollu se glóbus nepřekresluje (WebGL každý snímek by na mobilní GPU
 * soupeřilo se scrollem a stránka by cukala). Jakmile scroll dojede, plynule se znovu roztočí.
 */
import createGlobe, { type COBEOptions } from "cobe"
import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

/** [zeměpisná šířka, délka] → úhel phi, při kterém je dané místo uprostřed glóbu. */
const lonToPhi = (lon: number) => (3 * Math.PI) / 2 - (lon * Math.PI) / 180

const TEPLICE: [number, number] = [50.6404, 13.8245]

export const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,
  phi: lonToPhi(TEPLICE[1]),
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  // v2 kreslí značky jako „vznášející se“ disky – 0 = tečky na povrchu jako v původní verzi
  markerElevation: 0,
  scale: 1.1,
  markers: [
    { location: TEPLICE, size: 0.064 }, // sídlo
    { location: [52.52, 13.405], size: 0.032 }, // Berlín
    { location: [48.1372, 11.5755], size: 0.032 }, // Mnichov
    { location: [53.5511, 9.9937], size: 0.026 }, // Hamburk
    { location: [48.2082, 16.3738], size: 0.026 }, // Vídeň
    { location: [52.2297, 21.0122], size: 0.026 }, // Varšava
    { location: [51.9244, 4.4777], size: 0.026 }, // Rotterdam
    { location: [48.8566, 2.3522], size: 0.032 }, // Paříž
    { location: [51.5072, -0.1276], size: 0.032 }, // Londýn
    { location: [45.4642, 9.19], size: 0.026 }, // Milán
    { location: [41.0082, 28.9784], size: 0.032 }, // Istanbul
    { location: [25.2048, 55.2708], size: 0.032 }, // Dubaj
    { location: [31.2304, 121.4737], size: 0.038 }, // Šanghaj
    { location: [40.7128, -74.006], size: 0.045 }, // New York
    { location: [-23.5505, -46.6333], size: 0.032 }, // São Paulo
  ],
}

/** Rychlost samovolného otáčení (rad/s) – odpovídá původním 0.005 rad na snímek při 60 fps. */
const SPIN = 0.3

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string
  config?: COBEOptions
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  /** X souřadnice ukazatele při stisku (null = netáhne se). */
  const pointerStart = useRef<number | null>(null)
  /** Posun z táhnutí (rad); smyčka k němu plynule dobíhá. */
  const drag = useRef(0)
  const dragAtStart = useRef(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, config.devicePixelRatio || 2)
    let size = canvas.offsetWidth

    let globe: ReturnType<typeof createGlobe>
    try {
      globe = createGlobe(canvas, {
        ...config,
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
      })
    } catch {
      return // bez WebGL zůstane prázdné místo (canvas má opacity 0)
    }

    let phi = config.phi
    let dragSmooth = 0
    let raf = 0
    let last = 0
    let onScreen = false
    let shown = false
    /** Na dotyku: probíhá scroll (glóbus stojí). */
    let scrolling = false
    let scrollTimer = 0
    /** 0…1 – rozjezd otáčení po pauze, ať se glóbus nerozběhne skokem. */
    let spinGain = 1

    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      spinGain = Math.min(1, spinGain + dt * 1.5)
      if (!reduce && pointerStart.current === null) phi += SPIN * dt * spinGain * spinGain
      dragSmooth += (drag.current - dragSmooth) * Math.min(1, dt * 10)
      globe.update({ phi: phi + dragSmooth, width: size * dpr, height: size * dpr })
      if (!shown) {
        shown = true
        canvas.style.opacity = "1"
      }
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      // první snímek vykreslit i během scrollu (jinak by glóbus zůstal neviditelný, dokud se nezastaví)
      if (raf || !onScreen || document.hidden || (scrolling && shown)) return
      last = 0
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const ro = new ResizeObserver(() => {
      size = canvas.offsetWidth
      if (!raf) globe.update({ width: size * dpr, height: size * dpr })
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        onScreen ? start() : stop()
      },
      // s předstihem: první vykreslení (nahrání do GPU) proběhne ještě mimo záběr
      { rootMargin: "300px 0px" },
    )
    io.observe(wrap)

    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener("visibilitychange", onVisibility)

    const onScroll = () => {
      scrolling = true
      if (raf && shown) {
        spinGain = 0
        stop()
      }
      clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(() => {
        scrolling = false
        start()
      }, 160)
    }
    if (touch) window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("scroll", onScroll)
      clearTimeout(scrollTimer)
      globe.destroy()
    }
  }, [config])

  const setGrabbing = (on: boolean) => {
    if (canvasRef.current) canvasRef.current.style.cursor = on ? "grabbing" : "grab"
  }

  return (
    <div
      ref={wrapRef}
      className={cn("absolute inset-0 mx-auto aspect-[1/1] w-full max-w-[600px]", className)}
    >
      <canvas
        ref={canvasRef}
        className="size-full cursor-grab touch-pan-y opacity-0 transition-opacity duration-1000 [contain:layout_paint_size]"
        onPointerDown={(e) => {
          pointerStart.current = e.clientX
          dragAtStart.current = drag.current
          setGrabbing(true)
        }}
        onPointerMove={(e) => {
          if (pointerStart.current === null) return
          drag.current = dragAtStart.current + (e.clientX - pointerStart.current) / 200
        }}
        onPointerUp={() => {
          pointerStart.current = null
          setGrabbing(false)
        }}
        onPointerOut={() => {
          pointerStart.current = null
          setGrabbing(false)
        }}
        onPointerCancel={() => {
          pointerStart.current = null
          setGrabbing(false)
        }}
      />
    </div>
  )
}
