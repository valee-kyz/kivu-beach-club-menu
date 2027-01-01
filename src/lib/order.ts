import {
  DEFAULT_TABLE,
  RESTAURANT_WHATSAPP,
  VAT_RATE,
  type MenuItem,
} from '../data/menu'

export interface CartLine {
  /** Unique key: item + option + note. Lines with the same key are merged. */
  key: string
  itemId: string
  name: string
  image: string
  type: MenuItem['type']
  unitPrice: number
  option: string
  notes: string
  qty: number
}

export interface OrderTotals {
  count: number
  subtotal: number
  vat: number
  total: number
}

/** ₦26,000 — always comma separated, no decimals. */
export function formatNaira(amount: number): string {
  const rounded = Math.round(amount)
  const sign = rounded < 0 ? '-' : ''
  const digits = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${sign}₦${digits}`
}

/** Reads ?table= from a query string and normalises it ("12" → "Table 12"). */
export function resolveTable(search: string): string {
  const raw = new URLSearchParams(search).get('table')?.trim() ?? ''
  if (!raw) return DEFAULT_TABLE
  const clean = raw.slice(0, 24)
  return /^table\b/i.test(clean) ? clean : `Table ${clean}`
}

export function lineKey(itemId: string, option: string, notes: string): string {
  return `${itemId}__${option}__${notes.trim().toLowerCase()}`
}

export function addCartLine(
  lines: CartLine[],
  item: MenuItem,
  option: string,
  notes: string,
  qty: number,
): CartLine[] {
  const cleanNotes = notes.trim()
  const key = lineKey(item.id, option, cleanNotes)
  if (lines.some((line) => line.key === key)) {
    return lines.map((line) =>
      line.key === key ? { ...line, qty: line.qty + qty } : line,
    )
  }
  return [
    ...lines,
    {
      key,
      itemId: item.id,
      name: item.name,
      image: item.image,
      type: item.type,
      unitPrice: item.price,
      option,
      notes: cleanNotes,
      qty,
    },
  ]
}

export function calculateTotals(lines: CartLine[]): OrderTotals {
  const subtotal = lines.reduce(
    (sum, line) => sum + line.unitPrice * line.qty,
    0,
  )
  const vat = Math.round(subtotal * VAT_RATE)
  return {
    count: lines.reduce((sum, line) => sum + line.qty, 0),
    subtotal,
    vat,
    total: subtotal + vat,
  }
}

export function vatFor(amount: number): number {
  return Math.round(amount * VAT_RATE)
}

/** Builds a clean WhatsApp order message link for the given table and lines. */
export function buildWhatsAppUrl(table: string, lines: CartLine[]): string {
  const totals = calculateTotals(lines)
  const rule = '──────────────'

  const itemBlocks = lines.map((line, index) => {
    const rows = [
      `${index + 1}. ${line.qty}× ${line.name} — ${formatNaira(
        line.unitPrice * line.qty,
      )}`,
    ]
    if (line.option) rows.push(`    • Option: ${line.option}`)
    if (line.notes) rows.push(`    • Note: ${line.notes}`)
    return rows.join('\n')
  })

  const message = [
    '*ASTON BEACH CLUB — NEW ORDER*',
    `Table: ${table}`,
    rule,
    itemBlocks.join('\n'),
    rule,
    `Subtotal: ${formatNaira(totals.subtotal)}`,
    `VAT (7.5%): ${formatNaira(totals.vat)}`,
    `*Estimated Total: ${formatNaira(totals.total)}*`,
    '',
    'Please confirm my order. Thank you!',
  ].join('\n')

  return `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`
}
