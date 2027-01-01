/**
 * Aston Beach Club — menu data.
 *
 * Swap RESTAURANT_WHATSAPP to the club's real WhatsApp number (digits only,
 * with country code, no "+" or spaces) to send orders to that number.
 */
export const RESTAURANT_WHATSAPP = '2348102653115'

export const VAT_RATE = 0.075
export const DEFAULT_TABLE = 'Table 12'
/** Tables guests can pick from: Table 1 … Table 100. */
export const TABLE_COUNT = 100

export type MenuCategory = 'food' | 'drinks'
export type MenuSection = 'Breakfast' | 'Salad' | 'Signature Mocktails'
export type TypeFilter = MenuCategory | 'all'
export type SectionFilter = MenuSection | 'all'

export interface MenuItem {
  id: string
  name: string
  section: MenuSection
  type: MenuCategory
  /** Price in Nigerian Naira (NGN), VAT excluded. */
  price: number
  description: string
  options: string[]
  has3D: boolean
  /** Public path to the dish photo. Falls back to a drawn illustration if missing. */
  image: string
  /** Optional .glb model URL for the 3D viewer. Empty = built-in turntable stage. */
  modelUrl: string
}

export const MENU_SECTIONS: MenuSection[] = [
  'Breakfast',
  'Salad',
  'Signature Mocktails',
]

export const SECTION_ICONS: Record<MenuSection, string> = {
  Breakfast: '☀',
  Salad: '❋',
  'Signature Mocktails': '✦',
}

export const MENU_ITEMS: MenuItem[] = [
  // ── Breakfast ──────────────────────────────────────────────────────────
  {
    id: 'english-breakfast',
    name: 'English Breakfast',
    section: 'Breakfast',
    type: 'food',
    price: 20000,
    description:
      'Eggs cooked to your liking with sausages, baked beans and toasted bread.',
    options: ['Scrambled', 'Sunny Side Up', 'Fried'],
    has3D: true,
    image: '/images/english-breakfast.jpg',
    modelUrl: '',
  },
  {
    id: 'yam-and-eggs',
    name: 'Yam & Eggs',
    section: 'Breakfast',
    type: 'food',
    price: 15000,
    description:
      'Golden fried yam served with sautéed eggs, fresh tomatoes, onions and peppers.',
    options: ['Mild Spice', 'Extra Pepper', 'No Peppers'],
    has3D: true,
    image: '/images/yam-and-eggs.jpg',
    modelUrl: '',
  },
  {
    id: 'omelette-and-sausage',
    name: 'Omelette & Sausage',
    section: 'Breakfast',
    type: 'food',
    price: 15000,
    description:
      'Fluffy omelette prepared with fresh tomatoes and onions, served with grilled sausages.',
    options: ['Regular', 'Extra Cheese', 'Well Done'],
    has3D: false,
    image: '/images/omelette-and-sausage.jpg',
    modelUrl: '',
  },

  // ── Salad ──────────────────────────────────────────────────────────────
  {
    id: 'atlantic-shrimp-salad',
    name: 'Atlantic Shrimp Salad',
    section: 'Salad',
    type: 'food',
    price: 26000,
    description:
      'Fresh grilled shrimp, crisp mixed greens, cherry tomatoes, avocado, cucumber, and citrus-herb dressing.',
    options: ['Citrus Vinaigrette', 'Spicy Mayo', 'Dressing on the Side'],
    has3D: true,
    image: '/images/atlantic-shrimp-salad.jpg',
    modelUrl: '',
  },

  // ── Signature Mocktails ────────────────────────────────────────────────
  {
    id: 'passion-sunrise',
    name: 'Passion Sunrise',
    section: 'Signature Mocktails',
    type: 'drinks',
    price: 13000,
    description:
      'Lime juice, orange juice, passion syrup and grenadine syrup.',
    options: ['Regular Ice', 'Less Ice', 'No Ice'],
    has3D: true,
    image: '/images/passion-sunrise.jpg',
    modelUrl: '',
  },
  {
    id: 'peach-and-passion',
    name: 'Peach & Passion',
    section: 'Signature Mocktails',
    type: 'drinks',
    price: 13000,
    description: 'Peach tea, peach syrup, lime juice and passion syrup.',
    options: ['Regular Ice', 'Less Ice', 'Extra Sweet'],
    has3D: false,
    image: '/images/peach-and-passion.jpg',
    modelUrl: '',
  },
  {
    id: 'frozen-mint-lemonade',
    name: 'Frozen Mint Lemonade',
    section: 'Signature Mocktails',
    type: 'drinks',
    price: 13000,
    description:
      'Freshly squeezed lemon juice with fresh mint leaves.',
    options: ['Regular', 'Extra Mint', 'Light Sugar'],
    has3D: false,
    image: '/images/frozen-mint-lemonade.jpg',
    modelUrl: '',
  },
  {
    id: 'virgin-colada',
    name: 'Virgin Colada',
    section: 'Signature Mocktails',
    type: 'drinks',
    price: 13000,
    description:
      'Pineapple juice, cream of coconut or coconut milk, garnished with a fresh pineapple slice.',
    options: [
      'Classic Pineapple',
      'Extra Coconut Flakes',
      'Less Sweet',
    ],
    has3D: true,
    image: '/images/virgin-colada.jpg',
    modelUrl: '',
  },
  {
    id: 'chapman',
    name: 'CHAPMAN',
    section: 'Signature Mocktails',
    type: 'drinks',
    price: 13000,
    description:
      'Classic Nigerian citrus mocktail with cucumber, lemon, and bitters.',
    options: ['Classic', 'Extra Cucumber', 'Less Bitters'],
    has3D: true,
    image: '/images/chapman.jpg',
    modelUrl: '',
  },
]

export function findMenuItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id)
}
