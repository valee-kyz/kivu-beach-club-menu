import { motion } from 'framer-motion'
import {
  MENU_SECTIONS,
  type SectionFilter,
  type TypeFilter,
} from '../data/menu'

const TYPE_TABS: Array<{ value: TypeFilter; label: string }> = [
  { value: 'food', label: 'Food' },
  { value: 'drinks', label: 'Drinks' },
  { value: 'all', label: 'All' },
]

interface FilterBarProps {
  typeFilter: TypeFilter
  onTypeChange: (value: TypeFilter) => void
  query: string
  onQueryChange: (value: string) => void
  section: SectionFilter
  onSectionChange: (value: SectionFilter) => void
}

export function FilterBar({
  typeFilter,
  onTypeChange,
  query,
  onQueryChange,
  section,
  onSectionChange,
}: FilterBarProps) {
  return (
    <section
      aria-label="Menu filters"
      className="mx-auto max-w-3xl px-4 pt-5"
    >
      {/* segmented type tabs */}
      <div
        role="tablist"
        aria-label="Menu type"
        className="grid grid-cols-3 gap-1 rounded-full border border-forest/10 bg-sand-deep/70 p-1"
      >
        {TYPE_TABS.map((tab) => {
          const active = typeFilter === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTypeChange(tab.value)}
              className={`relative h-9 rounded-full text-[13px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                active ? 'text-sand' : 'text-forest/65 hover:text-forest'
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="aston-type-pill"
                  className="absolute inset-0 rounded-full bg-forest shadow-[0_8px_16px_-8px_rgba(31,46,36,0.75)]"
                  transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                />
              ) : null}
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
        {/* live search */}
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search dishes or drinks</span>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
          </svg>
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search dishes or drinks"
            className="h-11 w-full rounded-2xl border border-forest/10 bg-white/85 pr-10 pl-10 text-sm text-ink shadow-[0_4px_14px_-10px_rgba(31,46,36,0.5)] transition placeholder:text-muted/65 focus:border-terracotta/70 focus:ring-2 focus:ring-terracotta/20 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onQueryChange('')}
              className="absolute top-1/2 right-2.5 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-forest/8 text-forest/70 transition hover:bg-forest/15 focus-visible:outline-2 focus-visible:outline-terracotta"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          ) : null}
        </label>

        {/* quick section jump */}
        <label className="relative block sm:w-52">
          <span className="sr-only">Jump to section</span>
          <select
            value={section}
            onChange={(event) =>
              onSectionChange(event.target.value as SectionFilter)
            }
            className="h-11 w-full cursor-pointer appearance-none rounded-2xl border border-forest/10 bg-white/85 pr-10 pl-4 text-sm font-medium text-forest shadow-[0_4px_14px_-10px_rgba(31,46,36,0.5)] transition focus:border-terracotta/70 focus:ring-2 focus:ring-terracotta/20 focus:outline-none"
          >
            <option value="all">All Sections</option>
            {MENU_SECTIONS.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-forest/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </label>
      </div>
    </section>
  )
}
