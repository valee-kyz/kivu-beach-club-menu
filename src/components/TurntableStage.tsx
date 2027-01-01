import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { usePrefersReducedMotion } from '../lib/hooks'

/** Resting tilt (degrees around X) and the amount the photo swings back on drag. */
const BASE_X = 10
const X_MIN = -12
const X_MAX = 26
/** Horizontal drag is clamped to this arc so the photo never turns edge-on. */
const Y_MIN = -38
const Y_MAX = 38
const MIN_ZOOM = 0.7
const MAX_ZOOM = 1.5
const ZOOM_STEP = 0.15
/** Gentle idle sway: degrees of yaw / tilt and milliseconds per cycle. */
const SWAY_YAW = 6
const SWAY_TILT = 2.5
const SWAY_PERIOD = 7200
/** Max photo shift in px per degree of rotation (the photo is oversized to hide it). */
const PARALLAX_X = 0.34
const PARALLAX_Y = 0.4
/** Extra scale on the photo inside the platter so parallax never shows an edge. */
const PHOTO_SCALE = 1.18

const SPOKES = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6)
const TICKS = Array.from({ length: 36 }, (_, i) => (i * Math.PI) / 18)

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function FloorGrid() {
  return (
    <svg viewBox="0 0 360 360" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="aston-turntable-disc" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3D6049" stopOpacity="0.6" />
          <stop offset="0.68" stopColor="#2A4334" stopOpacity="0.42" />
          <stop offset="1" stopColor="#1F2E24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="180" cy="180" r="172" fill="url(#aston-turntable-disc)" />
      <g fill="none" stroke="#F6F1E7" strokeOpacity="0.26">
        <circle cx="180" cy="180" r="168" strokeWidth="1.6" />
        <circle cx="180" cy="180" r="126" strokeWidth="1" />
        <circle cx="180" cy="180" r="84" strokeWidth="1" />
        <circle cx="180" cy="180" r="42" strokeWidth="1" />
      </g>
      <g stroke="#F6F1E7" strokeOpacity="0.16" strokeWidth="1">
        {SPOKES.map((angle, i) => (
          <line
            key={i}
            x1={180 + Math.cos(angle) * 18}
            y1={180 + Math.sin(angle) * 18}
            x2={180 + Math.cos(angle) * 168}
            y2={180 + Math.sin(angle) * 168}
          />
        ))}
      </g>
      <g stroke="#F6F1E7" strokeOpacity="0.42" strokeWidth="1.6" strokeLinecap="round">
        {TICKS.map((angle, i) => {
          const inner = i % 3 === 0 ? 156 : 162
          return (
            <line
              key={i}
              x1={180 + Math.cos(angle) * inner}
              y1={180 + Math.sin(angle) * inner}
              x2={180 + Math.cos(angle) * 168}
              y2={180 + Math.sin(angle) * 168}
            />
          )
        })}
      </g>
      <circle cx="180" cy="180" r="5" fill="#B85D32" />
      <circle
        cx="180"
        cy="180"
        r="168"
        fill="none"
        stroke="#B85D32"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeDasharray="2 20"
        strokeLinecap="round"
      />
    </svg>
  )
}

function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_120%_at_50%_0%,#35493C_0%,#1C2A22_60%,#101A14_100%)]">
      <div className="flex flex-col items-center gap-1.5 text-sand/55">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M4 8h3l1.5-2h7L17 8h3v11H4V8Z" />
          <circle cx="12" cy="13" r="3.4" />
        </svg>
        <span className="text-[10px] font-semibold tracking-[0.16em] uppercase">
          Photo coming soon
        </span>
      </div>
    </div>
  )
}

export interface TurntableStageProps {
  /** Public path to the item photo, e.g. /images/chapman.jpg. */
  image: string
  name: string
}

/**
 * Built-in photo showcase. The real dish photo sits on a circular platter that
 * drags within a clamped arc (tilt + yaw), with a subtle parallax shift and a
 * moving light sheen. Use +/− to zoom and the reset button to return to rest.
 */
export function TurntableStage({ image, name }: TurntableStageProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)
  const sheenRef = useRef<HTMLDivElement>(null)
  const rot = useRef({ x: BASE_X, y: 0 })
  const zoomRef = useRef(1)
  const dragRef = useRef<{
    id: number
    startX: number
    startY: number
    rotX: number
    rotY: number
  } | null>(null)
  const autoRef = useRef(true)
  const reducedMotion = usePrefersReducedMotion()

  const [dragging, setDragging] = useState(false)
  const [zoomPct, setZoomPct] = useState(100)
  const [failed, setFailed] = useState(false)

  const apply = useCallback(() => {
    const scene = sceneRef.current
    if (!scene) return
    const { x, y } = rot.current
    scene.style.transform = `scale(${zoomRef.current}) rotateX(${x}deg) rotateY(${y}deg)`

    const photo = photoRef.current
    if (photo) {
      photo.style.transform = `scale(${PHOTO_SCALE}) translate3d(${(
        -y * PARALLAX_X
      ).toFixed(2)}px, ${(x * PARALLAX_Y).toFixed(2)}px, 0)`
    }

    const sheen = sheenRef.current
    if (sheen) {
      sheen.style.background = `radial-gradient(55% 75% at ${(50 + y * 1.1).toFixed(
        1,
      )}% ${(34 - (x - BASE_X) * 1.3).toFixed(1)}%, rgba(255,255,255,0.34), rgba(255,255,255,0) 62%)`
    }
  }, [])

  // Gentle idle sway. Updates the DOM transform directly (no React re-renders).
  useEffect(() => {
    apply()
    if (reducedMotion) {
      autoRef.current = false
      return
    }
    let raf = 0
    const tick = (now: number) => {
      if (autoRef.current && !dragRef.current) {
        const phase = ((now % SWAY_PERIOD) / SWAY_PERIOD) * Math.PI * 2
        rot.current.y = Math.sin(phase) * SWAY_YAW
        rot.current.x = BASE_X + Math.sin(phase * 2 + 0.6) * SWAY_TILT
        apply()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [apply, reducedMotion])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rotX: rot.current.x,
      rotY: rot.current.y,
    }
    autoRef.current = false
    setDragging(true)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    rot.current.y = clamp(
      drag.rotY + (event.clientX - drag.startX) * 0.42,
      Y_MIN,
      Y_MAX,
    )
    rot.current.x = clamp(
      drag.rotX - (event.clientY - drag.startY) * 0.24,
      X_MIN,
      X_MAX,
    )
    apply()
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    dragRef.current = null
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const nudgeZoom = (delta: number) => {
    zoomRef.current = clamp(zoomRef.current + delta, MIN_ZOOM, MAX_ZOOM)
    setZoomPct(Math.round(zoomRef.current * 100))
    apply()
  }

  const resetView = () => {
    rot.current = { x: BASE_X, y: 0 }
    zoomRef.current = 1
    setZoomPct(100)
    autoRef.current = !reducedMotion
    apply()
  }

  const stop = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.stopPropagation()
  }

  const hasPhoto = Boolean(image) && !failed

  return (
    <div
      role="group"
      aria-label={`360 degree 3D preview of ${name}. Drag to rotate, use the zoom buttons to zoom.`}
      className={`relative isolate h-[300px] w-full touch-none overflow-hidden bg-[radial-gradient(125%_95%_at_50%_0%,#3C5644_0%,#1F2E24_56%,#14211A_100%)] select-none sm:h-[320px] ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ perspective: '1100px', perspectiveOrigin: '50% 40%' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* soft vignette + sun glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 34%, rgba(255,214,140,0.16), rgba(255,214,140,0) 70%)',
        }}
      />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          ref={sceneRef}
          className="relative h-[232px] w-[232px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `scale(1) rotateX(${BASE_X}deg) rotateY(0deg)`,
            willChange: 'transform',
          }}
        >
          {/* turntable floor */}
          <div
            className="absolute left-1/2 top-1/2 h-[330px] w-[330px]"
            style={{
              transform:
                'translate(-50%, -50%) translateY(106px) rotateX(90deg)',
            }}
          >
            <FloorGrid />
          </div>

          {/* floating contact shadow */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[180px] w-[180px] rounded-full"
            style={{
              transform:
                'translate(-50%, -50%) translateY(96px) rotateX(90deg)',
              background:
                'radial-gradient(closest-side, rgba(4,10,7,0.62), rgba(4,10,7,0.25) 55%, rgba(4,10,7,0))',
            }}
          />

          {/* platter rim behind the photo */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[232px] w-[232px] rounded-full"
            style={{
              transform: 'translate(-50%, -50%) translateZ(-18px)',
              background: 'linear-gradient(160deg, #2E4536 0%, #14211A 100%)',
              boxShadow: '0 22px 34px -14px rgba(0,0,0,0.65)',
            }}
          />

          {/* photo platter */}
          <div
            className="absolute left-1/2 top-1/2 h-[232px] w-[232px] overflow-hidden rounded-full border border-white/15 bg-forest-deep shadow-[0_26px_44px_-18px_rgba(0,0,0,0.75)]"
            style={{
              transform: 'translate(-50%, -50%)',
              backfaceVisibility: 'hidden',
            }}
          >
            {hasPhoto ? (
              <img
                ref={photoRef}
                src={image}
                alt={name}
                draggable={false}
                onError={() => setFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
                style={{
                  transform: `scale(${PHOTO_SCALE})`,
                  willChange: 'transform',
                }}
              />
            ) : (
              <PhotoPlaceholder />
            )}

            {/* moving light sheen */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              style={{
                background:
                  'radial-gradient(55% 75% at 50% 34%, rgba(255,255,255,0.34), rgba(255,255,255,0) 62%)',
              }}
            />

            {/* inner rim shade for depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_26px_rgba(0,0,0,0.42)]"
            />
          </div>
        </div>
      </div>

      {/* stage label */}
      <div className="pointer-events-none absolute top-4 left-3 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-sand/95 uppercase backdrop-blur-md">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta" />
        3D View • Drag to Rotate 360°
      </div>

      {/* zoom + reset controls */}
      <div className="absolute right-3 bottom-3 z-10 flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Reset 3D view"
          title="Reset view"
          onPointerDown={stop}
          onClick={resetView}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-sand backdrop-blur-md transition hover:bg-white/20 active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          title="Zoom out"
          onPointerDown={stop}
          onClick={() => nudgeZoom(-ZOOM_STEP)}
          disabled={zoomPct <= Math.round(MIN_ZOOM * 100)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-lg leading-none text-sand backdrop-blur-md transition hover:bg-white/20 active:scale-95 disabled:opacity-35"
        >
          −
        </button>
        <span className="w-9 text-center text-[10px] font-semibold tabular-nums text-sand/70">
          {zoomPct}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          title="Zoom in"
          onPointerDown={stop}
          onClick={() => nudgeZoom(ZOOM_STEP)}
          disabled={zoomPct >= Math.round(MAX_ZOOM * 100)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-lg leading-none text-sand backdrop-blur-md transition hover:bg-white/20 active:scale-95 disabled:opacity-35"
        >
          +
        </button>
      </div>
    </div>
  )
}
