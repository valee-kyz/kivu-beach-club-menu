interface HeaderProps {
  /** Normalised table label, e.g. "Table 12". */
  table: string
  /** Opens the table picker sheet. */
  onTableClick: () => void
}

function SunWaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="11.5" r="4.6" fill="currentColor" />
      <path
        d="M3 21.5c3.5-3 7-3 10.5 0s7 3 10.5 0 4-2.2 5-2.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M5 26.6c3-2.3 6-2.3 9 0s6 2.3 9 0 3.6-1.9 4.4-2.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

function TableIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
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

export function Header({ table, onTableClick }: HeaderProps) {
  return (
    <header className="relative overflow-hidden bg-forest text-sand">
      {/* ambient coastal glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(184,93,50,0.55) 0%, rgba(184,93,50,0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-24 h-56 w-56 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(246,241,231,0.10) 0%, rgba(246,241,231,0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, #F6F1E7 0 1px, transparent 1px 14px)',
        }}
      />

      <div className="relative mx-auto max-w-3xl px-5 pt-7 pb-9 text-center sm:pt-9">
        <div className="mb-3.5 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-sand/25 sm:w-14" />
          <SunWaveMark className="h-6 w-6 text-terracotta" />
          <span aria-hidden="true" className="h-px w-10 bg-sand/25 sm:w-14" />
        </div>

        <h1 className="font-serif text-[25px] leading-none font-bold tracking-[0.17em] text-sand sm:text-[32px]">
          ASTON BEACH CLUB
        </h1>

        <p className="mx-auto mt-3 max-w-md text-[10.5px] leading-relaxed font-medium tracking-[0.16em] text-sand/70 uppercase sm:text-[11.5px]">
          Food &amp; Drinks • Inside Nautica Beach Resort, Lekki
        </p>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onTableClick}
            aria-haspopup="dialog"
            aria-label={`${table} — change table`}
            className="inline-flex items-center gap-1.5 rounded-full border border-sand/20 bg-sand/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sand shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-sm transition hover:border-terracotta/70 hover:bg-sand/15 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            <TableIcon className="h-3.5 w-3.5 text-terracotta" />
            {table}
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3 text-sand/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* wave divider into the sand page */}
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="relative block h-5 w-full text-sand sm:h-6"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 40V23C120 8 240 2 360 11s240 22 360 19 240-20 360-22 240 10 360 16v16z"
          fill="currentColor"
        />
      </svg>
    </header>
  )
}
