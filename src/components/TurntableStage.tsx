import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { MenuCategory } from '../data/menu'
import { usePrefersReducedMotion } from '../lib/hooks'
import { IllustrationLayer, type IllustrationPart } from './TurntableIllustrations'

const BASE_X = 14
const BASE_Y = -18
const X_MIN = -24
const X_MAX = 54
const MIN_ZOOM = 0.7
const MAX_ZOOM = 1.5
const ZOOM_STEP = 0.15
/** Degrees per millisecond for the gentle idle spin (≈ 25s per turn). */
const AUTO_SPIN_SPEED = 0.0145

const LAYERS: Array<{ part: IllustrationPart; z: number }> = [
  { part: 'back', z: -38 },
  { part: 'mid', z: 0 },
  { part: 'front', z: 38 },
]

const SPOKES = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6)
const TICKS = Array.from({ length: 36 }, (_, i) => (i * Math.PI) / 18)

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function FloorGrid() {
  return (
    <svg viewBox="0 0 360 360" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="kivu-turntable-disc" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3D6049" stopOpacity="0.6" />
          <stop offset="0.68" stopColor="#2A4334" stopOpacity="0.42" />
          <stop offset="1" stopColor="#1F2E24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="180" cy="180" r="172" fill="url(#kivu-turntable-disc)" />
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

export interface TurntableStageProps {
  itemId: string
  kind: MenuCategory
  name: string
}

/**
 * Built-in 360° showcase. Drag with mouse or touch to rotate, use +/− to zoom.
 * Layers live at different Z depths so the art has real parallax.
 */
export function TurntableStage({ itemId, kind, name }: TurntableStageProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const rot = useRef({ x: BASE_X, y: BASE_Y })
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

  const apply = useCallback(() => {
    const scene = sceneRef.current
    if (!scene) return
    scene.style.transform = `scale(${zoomRef.current}) rotateX(${rot.current.x}deg) rotateY(${rot.current.y}deg)`
  }, [])

  // Idle auto-spin. Updates the DOM transform directly (no React re-renders).
  useEffect(() => {
    apply()
    if (reducedMotion) {
      autoRef.current = false
      return
    }
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      if (autoRef.current && !dragRef.current) {
        rot.current.y += dt * AUTO_SPIN_SPEED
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
    rot.current.y = drag.rotY + (event.clientX - drag.startX) * 0.55
    rot.current.x = clamp(
      drag.rotX - (event.clientY - drag.startY) * 0.3,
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
    rot.current = { x: BASE_X, y: BASE_Y }
    zoomRef.current = 1
    setZoomPct(100)
    autoRef.current = !reducedMotion
    apply()
  }

  const stop = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.stopPropagation()
  }

  return (
    <div
      ref={stageRef}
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
          className="relative h-[250px] w-[250px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `scale(1) rotateX(${BASE_X}deg) rotateY(${BASE_Y}deg)`,
            willChange: 'transform',
          }}
        >
          {/* turntable floor */}
          <div
            className="absolute left-1/2 top-1/2 h-[340px] w-[340px]"
            style={{
              transform:
                'translate(-50%, -50%) translateY(108px) rotateX(90deg)',
            }}
          >
            <FloorGrid />
          </div>

          {/* floating contact shadow */}
          <div
            className="absolute left-1/2 top-1/2 h-[190px] w-[190px] rounded-full"
            style={{
              transform:
                'translate(-50%, -50%) translateY(72px) rotateX(90deg)',
              background:
                'radial-gradient(closest-side, rgba(4,10,7,0.62), rgba(4,10,7,0.25) 55%, rgba(4,10,7,0))',
            }}
          />

          {/* dish depth layers */}
          {LAYERS.map((layer) => (
            <div
              key={layer.part}
              className="absolute left-1/2 top-1/2 h-[250px] w-[250px]"
              style={{
                transform: `translate(-50%, -50%) translateZ(${layer.z}px)`,
              }}
            >
              <IllustrationLayer
                id={itemId}
                kind={kind}
                part={layer.part}
                className="h-full w-full overflow-visible drop-shadow-[0_14px_16px_rgba(0,0,0,0.28)]"
              />
            </div>
          ))}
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
