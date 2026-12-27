import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TABLE_COUNT } from '../data/menu'
import { useBodyScrollLock, useEscapeKey } from '../lib/hooks'

interface TablePickerProps {
  open: boolean
  /** Current table label, e.g. "Table 12". */
  table: string
  onClose: () => void
  onSelect: (tableNumber: number) => void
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

function currentTableNumber(table: string): number | null {
  const match = /^table\s+(\d+)$/i.exec(table.trim())
  if (!match) return null
  const n = Number(match[1])
  return n >= 1 && n <= TABLE_COUNT ? n : null
}

function PickerSheet({
  table,
  onClose,
  onSelect,
}: Omit<TablePickerProps, 'open'>) {
  const [query, setQuery] = useState('')
  const selected = currentTableNumber(table)
  const selectedRef = useRef<HTMLButtonElement | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    sheetRef.current?.focus({ preventScroll: true })
    selectedRef.current?.scrollIntoView({ block: 'center' })
  }, [])

  const numbers = useMemo(() => {
    const q = query.trim().replace(/^table\s*/i, '')
    return Array.from({ length: TABLE_COUNT }, (_, i) => i + 1).filter((n) =>
      q ? String(n).includes(q) : true,
    )
  }, [query])

  return (
    <>
      <motion.button
        type="button"
        aria-label="Close table picker"
        onClick={onClose}
        className="fixed inset-0 z-[70] cursor-default bg-forest-deep/60 backdrop-blur-[3px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      <div className="pointer-events-none fixed inset-0 z-[70] flex items-end justify-center sm:p-5">
        <motion.div
          ref={sheetRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="table-picker-title"
          initial={{ y: '104%' }}
          animate={{ y: 0 }}
          exit={{ y: '104%' }}
          transition={{ type: 'spring', stiffness: 350, damping: 38 }}
          className="pointer-events-auto relative flex max-h-[78dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-sand shadow-[0_-24px_70px_-24px_rgba(0,0,0,0.55)] outline-none sm:rounded-[28px]"
        >
          {/* header */}
          <div className="shrink-0 border-b border-forest/8 px-5 pt-3 pb-4">
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1 w-10 rounded-full bg-forest/15"
            />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="table-picker-title"
                  className="font-serif text-xl font-bold text-forest"
                >
                  Select Your Table
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  Choose where you are seated. You are ordering for{' '}
                  <span className="font-semibold text-forest">{table}</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close table picker"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest/8 text-forest transition hover:bg-forest/15 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                <CloseIcon />
              </button>
            </div>

            <label className="mt-3 flex h-10 items-center gap-2 rounded-full border border-forest/12 bg-white/75 px-3.5 focus-within:border-terracotta/60 focus-within:ring-2 focus-within:ring-terracotta/15">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 text-forest/45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4.2-4.2" />
              </svg>
              <span className="sr-only">Find table number</span>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Find table number (1–100)"
                className="h-full w-full bg-transparent text-sm text-forest outline-none placeholder:text-muted/70"
              />
            </label>
          </div>

          {/* table grid */}
          <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            {numbers.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">
                No table matches “{query.trim().slice(0, 12)}”. Try a number
                from 1 to {TABLE_COUNT}.
              </p>
            ) : (
              <div
                role="group"
                aria-label="Tables 1 to 100"
                className="grid grid-cols-5 gap-2 sm:grid-cols-8"
              >
                {numbers.map((n) => {
                  const isSelected = selected === n
                  return (
                    <button
                      key={n}
                      ref={isSelected ? selectedRef : undefined}
                      type="button"
                      aria-label={`Table ${n}`}
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => onSelect(n)}
                      className={
                        isSelected
                          ? 'grid h-12 place-items-center rounded-xl bg-terracotta text-base font-bold text-white shadow-[0_10px_18px_-10px_rgba(184,93,50,1)] transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta'
                          : 'grid h-12 place-items-center rounded-xl border border-forest/10 bg-white/75 text-sm font-semibold text-forest transition hover:border-terracotta/50 hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta'
                      }
                    >
                      {n}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </>
  )
}

export function TablePicker({ open, ...props }: TablePickerProps) {
  useBodyScrollLock(open)
  useEscapeKey(open, props.onClose)
  return (
    <AnimatePresence>{open ? <PickerSheet {...props} /> : null}</AnimatePresence>
  )
}
