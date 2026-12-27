import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'
import { useBodyScrollLock, useEscapeKey } from '../lib/hooks'
import {
  buildWhatsAppUrl,
  calculateTotals,
  formatNaira,
  type CartLine,
} from '../lib/order'
import { ItemImage } from './ItemImage'

interface CartDrawerProps {
  open: boolean
  table: string
  lines: CartLine[]
  onClose: () => void
  onIncrement: (key: string) => void
  onDecrement: (key: string) => void
  onRemove: (key: string) => void
  onClear: () => void
  onAddMore: () => void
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

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12.2A1.8 1.8 0 0 0 9.1 21h5.8a1.8 1.8 0 0 0 1.8-1.8L17.5 7M10 11v6M14 11v6" />
    </svg>
  )
}

function TableIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 text-terracotta"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 9.5h18" />
      <path d="M5.5 9.5v2.5M18.5 9.5v2.5" />
      <path d="M7.5 9.5V20M16.5 9.5V20" />
      <path d="M9.5 9.5V6.6A1.6 1.6 0 0 1 11.1 5h1.8a1.6 1.6 0 0 1 1.6 1.6v2.9" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.73a.5.5 0 0 0 .62.62l4.8-1.27A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.15 15.05l-.3-.18-2.84.76.77-2.78-.19-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 4.02c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.4 0 1.4 1.03 2.76 1.17 2.95.15.2 2 3.2 4.95 4.36 2.45.97 2.95.78 3.48.73.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34-.29-.15-1.72-.85-1.99-.95-.26-.1-.46-.14-.65.15-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.08-.29-.15-1.23-.46-2.35-1.45-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.5.15-.18.2-.3.3-.5.1-.19.05-.36-.03-.5-.07-.15-.65-1.57-.9-2.15-.23-.56-.47-.48-.65-.49h-.53Z" />
    </svg>
  )
}

function EmptyCart({ onAddMore }: { onAddMore: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-forest/8 text-forest/50">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M5.5 8.5h13l-1 11.2a1.6 1.6 0 0 1-1.6 1.3H8.1a1.6 1.6 0 0 1-1.6-1.3l-1-11.2Z" />
          <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
        </svg>
      </div>
      <p className="mt-4 font-serif text-lg font-bold text-forest">
        Your order is empty
      </p>
      <p className="mt-1 max-w-xs text-sm text-muted">
        Add a dish or a drink from the menu to start your order.
      </p>
      <button
        type="button"
        onClick={onAddMore}
        className="mt-5 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-sand transition hover:bg-forest-soft active:scale-95"
      >
        Browse Menu
      </button>
    </div>
  )
}

export function CartDrawer({
  open,
  table,
  lines,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onAddMore,
}: CartDrawerProps) {
  useBodyScrollLock(open)
  useEscapeKey(open, onClose)

  const totals = useMemo(() => calculateTotals(lines), [lines])
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(table, lines),
    [table, lines],
  )

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close order summary"
            onClick={onClose}
            className="fixed inset-0 z-[60] cursor-default bg-forest-deep/60 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          <div className="pointer-events-none fixed inset-0 z-[60] flex items-end justify-center sm:p-5">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cart-title"
              initial={{ y: '104%' }}
              animate={{ y: 0 }}
              exit={{ y: '104%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 38 }}
              className="pointer-events-auto relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-sand shadow-[0_-24px_70px_-24px_rgba(0,0,0,0.55)] sm:rounded-[28px]"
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
                      id="cart-title"
                      className="font-serif text-xl font-bold text-forest"
                    >
                      Your Order
                    </h2>
                    <p className="mt-0.5 text-xs text-muted">
                      {totals.count} {totals.count === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close order summary"
                    className="grid h-9 w-9 place-items-center rounded-full bg-forest/8 text-forest transition hover:bg-forest/15 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    <CloseIcon />
                  </button>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1.5 text-[11.5px] font-semibold text-sand">
                  <TableIcon />
                  Ordering for {table}
                </div>
              </div>

              {/* body */}
              <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                {lines.length === 0 ? (
                  <EmptyCart onAddMore={onAddMore} />
                ) : (
                  <>
                    <ul className="space-y-2.5">
                      <AnimatePresence initial={false}>
                        {lines.map((line) => (
                          <motion.li
                            key={line.key}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.18 }}
                            className="rounded-2xl border border-forest/8 bg-white/75 p-2.5"
                          >
                            <div className="flex gap-3">
                              <ItemImage
                                src={line.image}
                                alt={line.name}
                                itemId={line.itemId}
                                kind={line.type}
                                className="h-16 w-16 shrink-0 rounded-xl"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-sm leading-tight font-bold text-forest">
                                    {line.name}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => onRemove(line.key)}
                                    aria-label={`Remove ${line.name} from order`}
                                    className="-mt-1 -mr-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-forest/40 transition hover:bg-terracotta/10 hover:text-terracotta active:scale-95"
                                  >
                                    <TrashIcon />
                                  </button>
                                </div>
                                <p className="mt-0.5 text-[11.5px] text-muted">
                                  {line.option}
                                </p>
                                {line.notes ? (
                                  <p className="mt-0.5 text-[11.5px] break-words text-muted italic">
                                    Note: {line.notes}
                                  </p>
                                ) : null}

                                <div className="mt-2 flex items-center justify-between gap-2">
                                  <div
                                    role="group"
                                    aria-label={`${line.name} quantity`}
                                    className="inline-flex h-8 items-center rounded-full border border-forest/12 bg-sand"
                                  >
                                    <button
                                      type="button"
                                      aria-label={`Decrease ${line.name} quantity`}
                                      onClick={() => onDecrement(line.key)}
                                      className="grid h-8 w-8 place-items-center rounded-full text-base leading-none text-forest transition hover:bg-forest/5 active:scale-90"
                                    >
                                      −
                                    </button>
                                    <span className="w-6 text-center text-xs font-bold text-forest tabular-nums">
                                      {line.qty}
                                    </span>
                                    <button
                                      type="button"
                                      aria-label={`Increase ${line.name} quantity`}
                                      onClick={() => onIncrement(line.key)}
                                      className="grid h-8 w-8 place-items-center rounded-full text-base leading-none text-forest transition hover:bg-forest/5 active:scale-90"
                                    >
                                      +
                                    </button>
                                  </div>
                                  <span className="font-serif text-sm font-bold text-terracotta tabular-nums">
                                    {formatNaira(line.unitPrice * line.qty)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>

                    {/* live tax breakdown */}
                    <div className="mt-4 rounded-2xl border border-forest/8 bg-white/70 p-4">
                      <dl className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <dt className="text-muted">Subtotal</dt>
                          <dd className="font-semibold text-forest tabular-nums">
                            {formatNaira(totals.subtotal)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-muted">VAT (7.5%)</dt>
                          <dd className="font-semibold text-forest tabular-nums">
                            {formatNaira(totals.vat)}
                          </dd>
                        </div>
                        <div className="border-t border-dashed border-forest/15 pt-2">
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="font-serif text-base font-bold text-forest">
                              Estimated Total
                            </dt>
                            <dd className="font-serif text-xl font-bold text-terracotta tabular-nums">
                              {formatNaira(totals.total)}
                            </dd>
                          </div>
                        </div>
                      </dl>
                      <p className="mt-3 text-[11px] leading-relaxed text-muted">
                        Prices include estimated 7.5% VAT. Final bill may
                        include applicable Lagos State consumption tax or
                        service charge.
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* footer actions */}
              {lines.length > 0 ? (
                <div className="shrink-0 border-t border-forest/8 bg-sand px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-4 text-[15px] font-bold text-white shadow-[0_14px_26px_-12px_rgba(184,93,50,1)] transition hover:bg-terracotta-dark active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    <WhatsAppIcon />
                    Send Order via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={onClear}
                    className="mt-1.5 h-10 w-full rounded-2xl text-[13px] font-semibold text-forest/60 transition hover:bg-forest/5 hover:text-terracotta active:scale-[0.99]"
                  >
                    Clear Cart
                  </button>
                </div>
              ) : null}
            </motion.div>
          </div>
        </>
      ) : null}
    </AnimatePresence>
  )
}
