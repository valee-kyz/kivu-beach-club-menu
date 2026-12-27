import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { MenuItem } from '../data/menu'
import { formatNaira } from '../lib/order'
import { ItemImage } from './ItemImage'

interface MenuCardProps {
  item: MenuItem
  onOpen: (item: MenuItem) => void
  onQuickAdd: (item: MenuItem) => void
}

function CubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </svg>
  )
}

export function MenuCard({ item, onOpen, onQuickAdd }: MenuCardProps) {
  const [justAdded, setJustAdded] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  const handleQuickAdd = () => {
    onQuickAdd(item)
    setJustAdded(true)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setJustAdded(false), 1300)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="group flex gap-3 rounded-[22px] border border-forest/8 bg-white/75 p-2.5 shadow-[0_12px_30px_-20px_rgba(31,46,36,0.5)] backdrop-blur-sm sm:p-3"
    >
      {/* thumbnail opens the detail / 3D sheet */}
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Open ${item.name} ${
          item.has3D ? '3D preview and options' : 'details and options'
        }`}
        className="relative h-[100px] w-[100px] shrink-0 self-start overflow-hidden rounded-2xl bg-sand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:h-[112px] sm:w-[112px]"
      >
        <ItemImage
          src={item.image}
          alt={item.name}
          itemId={item.id}
          kind={item.type}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.06]"
        />
        {item.has3D ? (
          <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-forest/92 px-2 py-1 text-[9px] leading-none font-bold tracking-[0.08em] text-sand uppercase shadow-sm backdrop-blur-sm">
            <CubeIcon className="h-2.5 w-2.5" />
            3D View
          </span>
        ) : null}
      </button>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            <h3 className="font-serif text-[17px] leading-tight font-bold text-forest sm:text-lg">
              {item.name}
            </h3>
          </button>
          <span className="shrink-0 font-serif text-[15px] leading-tight font-bold whitespace-nowrap text-terracotta sm:text-base">
            {formatNaira(item.price)}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted sm:text-[13px]">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-end pt-2.5">
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${item.name} to cart`}
            className={`inline-flex h-8 min-w-[76px] items-center justify-center rounded-full px-3.5 text-xs font-bold tracking-wide text-white shadow-[0_8px_16px_-8px_rgba(184,93,50,0.95)] transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
              justAdded
                ? 'bg-forest shadow-[0_8px_16px_-8px_rgba(31,46,36,0.9)]'
                : 'bg-terracotta hover:bg-terracotta-dark'
            }`}
          >
            {justAdded ? 'Added ✓' : '+ Add'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
