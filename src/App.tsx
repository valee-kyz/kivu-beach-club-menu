import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CartBar } from './components/CartBar'
import { CartDrawer } from './components/CartDrawer'
import { FilterBar } from './components/FilterBar'
import { Header } from './components/Header'
import { Item3DModal } from './components/Item3DModal'
import { MenuCard } from './components/MenuCard'
import { TablePicker } from './components/TablePicker'
import {
  MENU_ITEMS,
  MENU_SECTIONS,
  SECTION_ICONS,
  type MenuItem,
  type SectionFilter,
  type TypeFilter,
} from './data/menu'
import {
  addCartLine,
  calculateTotals,
  resolveTable,
  type CartLine,
} from './lib/order'

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function EmptyResults({
  query,
  onReset,
}: {
  query: string
  onReset: () => void
}) {
  const trimmed = query.trim()
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-forest/15 bg-white/40 px-6 py-12 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-forest/8 text-forest/50">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2M8.5 11h5" />
        </svg>
      </div>
      <p className="mt-4 max-w-xs font-serif text-lg leading-snug font-bold text-forest">
        {trimmed
          ? `Nothing on the menu matches “${trimmed.slice(0, 40)}”`
          : 'Nothing on the menu matches those filters'}
      </p>
      <p className="mt-1 max-w-xs text-sm text-muted">
        Try a different dish, drink, or section.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-sand transition hover:bg-forest-soft active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
      >
        Show full menu
      </button>
    </div>
  )
}

function App() {
  const [table, setTable] = useState(() => resolveTable(window.location.search))
  const [tablePickerOpen, setTablePickerOpen] = useState(false)
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [section, setSection] = useState<SectionFilter>('all')
  const [query, setQuery] = useState('')
  const [lines, setLines] = useState<CartLine[]>([])
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2100)
  }, [])

  const totals = useMemo(() => calculateTotals(lines), [lines])

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = MENU_ITEMS.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false
      if (section !== 'all' && item.section !== section) return false
      if (
        q &&
        !`${item.name} ${item.description} ${item.section}`
          .toLowerCase()
          .includes(q)
      ) {
        return false
      }
      return true
    })
    return MENU_SECTIONS.map((name) => ({
      name,
      items: filtered.filter((item) => item.section === name),
    })).filter((group) => group.items.length > 0)
  }, [typeFilter, section, query])

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      setLines((prev) =>
        addCartLine(prev, item, item.options[0] ?? '', '', 1),
      )
      showToast(`${item.name} added — ${item.options[0] ?? 'default'}`)
    },
    [showToast],
  )

  const handleModalAdd = useCallback(
    (item: MenuItem, option: string, notes: string, qty: number) => {
      setLines((prev) => addCartLine(prev, item, option, notes, qty))
      setActiveItem(null)
      showToast(`${qty}× ${item.name} added to your order`)
    },
    [showToast],
  )

  const increment = useCallback((key: string) => {
    setLines((prev) =>
      prev.map((line) =>
        line.key === key ? { ...line, qty: Math.min(20, line.qty + 1) } : line,
      ),
    )
  }, [])

  const decrement = useCallback((key: string) => {
    setLines((prev) =>
      prev.flatMap((line) => {
        if (line.key !== key) return [line]
        return line.qty > 1 ? [{ ...line, qty: line.qty - 1 }] : []
      }),
    )
  }, [])

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((line) => line.key !== key))
  }, [])

  const clearCart = useCallback(() => setLines([]), [])
  const closeModal = useCallback(() => setActiveItem(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  const openCart = useCallback(() => setCartOpen(true), [])
  const openTablePicker = useCallback(() => setTablePickerOpen(true), [])
  const closeTablePicker = useCallback(() => setTablePickerOpen(false), [])
  const handleSelectTable = useCallback(
    (tableNumber: number) => {
      const label = `Table ${tableNumber}`
      setTable(label)
      setTablePickerOpen(false)
      try {
        const url = new URL(window.location.href)
        url.searchParams.set('table', String(tableNumber))
        window.history.replaceState(null, '', url)
      } catch {
        // URL update is best-effort; the table still changes in the app.
      }
      showToast(`You are ordering for ${label}`)
    },
    [showToast],
  )
  const resetFilters = useCallback(() => {
    setTypeFilter('all')
    setSection('all')
    setQuery('')
  }, [])

  return (
    <div className="min-h-dvh bg-[#E7DFCF]">
      <div className="relative mx-auto flex min-h-dvh max-w-3xl flex-col bg-sand shadow-[0_0_70px_rgba(31,46,36,0.12)]">
        <Header table={table} onTableClick={openTablePicker} />

        <FilterBar
          typeFilter={typeFilter}
          onTypeChange={setTypeFilter}
          query={query}
          onQueryChange={setQuery}
          section={section}
          onSectionChange={setSection}
        />

        <main className="flex-1 px-4 pt-5 pb-40">
          {grouped.length === 0 ? (
            <EmptyResults query={query} onReset={resetFilters} />
          ) : (
            <div className="space-y-7">
              {grouped.map((group) => {
                const headingId = `section-${slug(group.name)}`
                return (
                  <motion.section
                    key={group.name}
                    layout
                    aria-labelledby={headingId}
                  >
                    <div className="mb-2.5 flex items-center gap-2.5 px-1">
                      <span
                        aria-hidden="true"
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest/8 text-xs text-terracotta"
                      >
                        {SECTION_ICONS[group.name]}
                      </span>
                      <h2
                        id={headingId}
                        className="font-serif text-[19px] leading-none font-bold whitespace-nowrap text-forest"
                      >
                        {group.name}
                      </h2>
                      <span
                        aria-hidden="true"
                        className="h-px min-w-3 flex-1 bg-forest/10"
                      />
                      <span className="shrink-0 text-[11px] font-semibold tracking-wide text-forest/45">
                        {group.items.length}{' '}
                        {group.items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <motion.div layout className="grid gap-2.5 md:grid-cols-2">
                      <AnimatePresence initial={false}>
                        {group.items.map((item) => (
                          <MenuCard
                            key={item.id}
                            item={item}
                            onOpen={setActiveItem}
                            onQuickAdd={handleQuickAdd}
                          />
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  </motion.section>
                )
              })}
            </div>
          )}

          <footer className="mt-10 text-center text-[11px] leading-relaxed text-muted/80">
            <p className="font-serif text-sm font-semibold tracking-[0.14em] text-forest/70 uppercase">
              Aston Beach Club
            </p>
            <p className="mt-1">
              Inside Nautica Beach Resort, Lekki • Lagos
            </p>
          </footer>
        </main>
      </div>

      <CartBar totals={totals} onViewOrder={openCart} />

      <Item3DModal
        item={activeItem}
        onClose={closeModal}
        onAdd={handleModalAdd}
      />

      <TablePicker
        open={tablePickerOpen}
        table={table}
        onClose={closeTablePicker}
        onSelect={handleSelectTable}
      />

      <CartDrawer
        open={cartOpen}
        table={table}
        lines={lines}
        onClose={closeCart}
        onIncrement={increment}
        onDecrement={decrement}
        onRemove={removeLine}
        onClear={clearCart}
        onAddMore={closeCart}
      />

      {/* toast */}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] flex justify-center px-4">
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="max-w-full rounded-full bg-forest-deep/95 px-4 py-2.5 text-center text-xs font-semibold text-sand shadow-xl backdrop-blur"
            >
              {toast}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
