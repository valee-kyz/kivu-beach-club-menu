import { AnimatePresence, motion } from 'framer-motion'
import { formatNaira, type OrderTotals } from '../lib/order'

interface CartBarProps {
  totals: OrderTotals
  onViewOrder: () => void
}

/** Floating bar above the bottom edge whenever the cart has at least 1 item. */
export function CartBar({ totals, onViewOrder }: CartBarProps) {
  const visible = totals.count > 0

  return (
    <AnimatePresence>
      {visible ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <motion.div
            initial={{ y: 96, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="pointer-events-auto flex w-full max-w-lg items-center gap-3 rounded-[24px] border border-white/10 bg-forest py-2 pr-2 pl-4 text-sand shadow-[0_24px_50px_-16px_rgba(15,26,19,0.8)]"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold tracking-[0.13em] text-sand/60 uppercase">
                {totals.count} {totals.count === 1 ? 'item' : 'items'} •
                estimated total
              </p>
              <p className="font-serif text-lg leading-tight font-bold text-sand tabular-nums">
                {formatNaira(totals.total)}
              </p>
            </div>
            <button
              type="button"
              onClick={onViewOrder}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-2xl bg-terracotta px-4 text-sm font-bold text-white shadow-[0_10px_20px_-10px_rgba(184,93,50,1)] transition hover:bg-terracotta-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand"
            >
              View Order
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
