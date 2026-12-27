import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { MenuItem } from '../data/menu'
import { loadModelViewer, useBodyScrollLock, useEscapeKey } from '../lib/hooks'
import { formatNaira, vatFor } from '../lib/order'
import { TurntableStage } from './TurntableStage'

const MAX_QTY = 20

interface Item3DModalProps {
  item: MenuItem | null
  onClose: () => void
  onAdd: (item: MenuItem, option: string, notes: string, qty: number) => void
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

function StagePill() {
  return (
    <div className="pointer-events-none absolute top-4 left-3 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-sand/95 uppercase backdrop-blur-md">
      <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta" />
      3D View • Drag to Rotate 360°
    </div>
  )
}

function ModalSheet({
  item,
  onClose,
  onAdd,
}: {
  item: MenuItem
  onClose: () => void
  onAdd: Item3DModalProps['onAdd']
}) {
  const [option, setOption] = useState(item.options[0] ?? '')
  const [qty, setQty] = useState(1)
  const [notes, setNotes] = useState('')
  const [modelMode, setModelMode] = useState<'loading' | 'ready' | 'fallback'>(
    item.modelUrl ? 'loading' : 'fallback',
  )
  const viewerRef = useRef<HTMLElement | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    sheetRef.current?.focus({ preventScroll: true })
  }, [])

  // Load Google's <model-viewer> on demand only when a .glb URL is set.
  useEffect(() => {
    if (!item.modelUrl) return
    let alive = true
    loadModelViewer()
      .then(() => {
        if (alive) setModelMode('ready')
      })
      .catch(() => {
        if (alive) setModelMode('fallback')
      })
    return () => {
      alive = false
    }
  }, [item.modelUrl])

  // If the .glb fails to load, drop back to the built-in turntable stage.
  useEffect(() => {
    if (modelMode !== 'ready') return
    const viewer = viewerRef.current
    if (!viewer) return
    const handleError = () => setModelMode('fallback')
    viewer.addEventListener('error', handleError)
    return () => viewer.removeEventListener('error', handleError)
  }, [modelMode])

  const lineTotal = item.price * qty
  const vat = vatFor(lineTotal)
  const useModelViewer = Boolean(item.modelUrl) && modelMode !== 'fallback'

  const handleAdd = () => {
    onAdd(item, option, notes, qty)
  }

  return (
    <>
      <motion.button
        type="button"
        aria-label="Close item details"
        onClick={onClose}
        className="fixed inset-0 z-50 cursor-default bg-forest-deep/60 backdrop-blur-[3px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center sm:p-5">
        <motion.div
          ref={sheetRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-sheet-title"
          initial={{ y: '104%' }}
          animate={{ y: 0 }}
          exit={{ y: '104%' }}
          transition={{ type: 'spring', stiffness: 360, damping: 38 }}
          className="pointer-events-auto relative flex max-h-[94dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-sand shadow-[0_-24px_70px_-24px_rgba(0,0,0,0.55)] outline-none sm:rounded-[28px]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 z-30 grid h-9 w-9 place-items-center rounded-full bg-forest/85 text-sand shadow-lg backdrop-blur-md transition hover:bg-forest active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand"
          >
            <CloseIcon />
          </button>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-1/2 z-30 h-1 w-10 -translate-x-1/2 rounded-full bg-white/45"
          />

          <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {/* 3D stage */}
            {useModelViewer ? (
              <div className="relative h-[300px] w-full overflow-hidden bg-[radial-gradient(125%_95%_at_50%_0%,#3C5644_0%,#1F2E24_56%,#14211A_100%)] sm:h-[320px]">
                {modelMode === 'ready' ? (
                  <model-viewer
                    ref={viewerRef}
                    src={item.modelUrl}
                    alt={`3D model of ${item.name}`}
                    camera-controls=""
                    auto-rotate=""
                    shadow-intensity="1"
                    className="h-full w-full"
                    style={{ width: '100%', height: '100%' }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[11px] font-semibold tracking-[0.24em] text-sand/70 uppercase">
                    Loading 3D preview…
                  </div>
                )}
                <StagePill />
              </div>
            ) : (
              <TurntableStage itemId={item.id} kind={item.type} name={item.name} />
            )}

            {/* details */}
            <div className="px-5 pt-4 pb-5">
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="item-sheet-title"
                  className="font-serif text-2xl leading-tight font-bold text-forest"
                >
                  {item.name}
                </h2>
                <span className="shrink-0 pt-0.5 font-serif text-xl leading-tight font-bold whitespace-nowrap text-terracotta">
                  {formatNaira(item.price)}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

              {item.options.length > 0 ? (
                <fieldset className="mt-5">
                  <legend className="text-[10.5px] font-bold tracking-[0.18em] text-forest/55 uppercase">
                    Choose an option
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {item.options.map((choice) => {
                      const active = option === choice
                      return (
                        <button
                          key={choice}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setOption(choice)}
                          className={`rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta active:scale-[0.97] ${
                            active
                              ? 'border-forest bg-forest text-sand shadow-[0_8px_16px_-10px_rgba(31,46,36,0.9)]'
                              : 'border-forest/12 bg-white/75 text-forest/75 hover:border-terracotta/50 hover:text-forest'
                          }`}
                        >
                          {choice}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              ) : null}

              <div className="mt-5 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-end">
                <div>
                  <p
                    id="item-qty-label"
                    className="text-[10.5px] font-bold tracking-[0.18em] text-forest/55 uppercase"
                  >
                    Quantity
                  </p>
                  <div
                    role="group"
                    aria-labelledby="item-qty-label"
                    className="mt-2.5 inline-flex h-11 items-center rounded-full border border-forest/12 bg-white/80"
                  >
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={qty <= 1}
                      onClick={() => setQty((value) => Math.max(1, value - 1))}
                      className="grid h-11 w-11 place-items-center rounded-full text-lg leading-none text-forest transition hover:bg-forest/5 active:scale-95 disabled:opacity-30"
                    >
                      −
                    </button>
                    <span
                      aria-live="polite"
                      className="w-8 text-center text-sm font-bold text-forest tabular-nums"
                    >
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={qty >= MAX_QTY}
                      onClick={() =>
                        setQty((value) => Math.min(MAX_QTY, value + 1))
                      }
                      className="grid h-11 w-11 place-items-center rounded-full text-lg leading-none text-forest transition hover:bg-forest/5 active:scale-95 disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                </div>

                <label className="block">
                  <span className="text-[10.5px] font-bold tracking-[0.18em] text-forest/55 uppercase">
                    Special Notes
                  </span>
                  <input
                    type="text"
                    value={notes}
                    maxLength={160}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Allergy, extra ice, sauce on the side"
                    className="mt-2.5 h-11 w-full rounded-2xl border border-forest/12 bg-white/80 px-4 text-sm text-ink transition placeholder:text-muted/60 focus:border-terracotta/70 focus:ring-2 focus:ring-terracotta/20 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* sticky footer */}
          <div className="shrink-0 border-t border-forest/10 bg-sand px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={handleAdd}
              className="flex h-12 w-full items-center justify-center rounded-2xl bg-terracotta px-4 text-[15px] font-bold text-white shadow-[0_14px_26px_-12px_rgba(184,93,50,1)] transition hover:bg-terracotta-dark active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              Add to Cart — {formatNaira(lineTotal)}
            </button>
            <p className="mt-2 text-center text-[11.5px] text-muted">
              + 7.5% VAT ({formatNaira(vat)}) calculated at checkout
            </p>
          </div>
        </motion.div>
      </div>
    </>
  )
}

export function Item3DModal({ item, onClose, onAdd }: Item3DModalProps) {
  useBodyScrollLock(item !== null)
  useEscapeKey(item !== null, onClose)

  return (
    <AnimatePresence>
      {item ? (
        <ModalSheet key={item.id} item={item} onClose={onClose} onAdd={onAdd} />
      ) : null}
    </AnimatePresence>
  )
}
