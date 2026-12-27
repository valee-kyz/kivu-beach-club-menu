import type { ReactNode } from 'react'
import type { MenuCategory } from '../data/menu'

/**
 * Procedural SVG food & drink art for the built-in 360° turntable stage.
 *
 * Every dish is split into three depth layers (back / mid / front) and drawn
 * on the same 320×320 grid. The stage stacks the layers on different Z planes
 * so dragging creates real parallax depth. The same art is used as the image
 * fallback on menu cards, so a missing photo never shows a broken icon.
 */
export type IllustrationPart = 'back' | 'mid' | 'front'
type Illustration = Record<IllustrationPart, ReactNode>

/* ─────────────────────────── shared mini shapes ─────────────────────────── */

function Shrimp({
  x,
  y,
  rotate = 0,
  scale = 1,
}: {
  x: number
  y: number
  rotate?: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M -23 10 L -42 2 L -39 15 L -49 24 L -31 22 Z" fill="#E0603A" />
      <path
        d="M -22 8 A 24 24 0 1 1 26 10"
        fill="none"
        stroke="#EE7F4B"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M -22 8 A 24 24 0 1 1 26 10"
        fill="none"
        stroke="#F8A277"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M -18 6 A 20 20 0 1 1 22 8"
        fill="none"
        stroke="#FFD0B0"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <g
        fill="none"
        stroke="#C24E28"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.75"
      >
        <path d="M -8 -12 L 0 -2" />
        <path d="M 6 -16 L 7 -4" />
        <path d="M 20 -11 L 15 -1" />
        <path d="M -19 -3 L -12 5" />
      </g>
    </g>
  )
}

function YamSlice({
  x,
  y,
  rotate = 0,
}: {
  x: number
  y: number
  rotate?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="-34" y="-17" width="68" height="40" rx="13" fill="#B9741F" />
      <rect
        x="-33"
        y="-21"
        width="66"
        height="38"
        rx="13"
        fill="url(#ye-yam)"
      />
      <rect
        x="-33"
        y="-21"
        width="66"
        height="38"
        rx="13"
        fill="none"
        stroke="#FBE29B"
        strokeWidth="2"
        opacity="0.65"
      />
      <g fill="#A9651A" opacity="0.35">
        <circle cx="-16" cy="-7" r="1.6" />
        <circle cx="2" cy="3" r="1.8" />
        <circle cx="17" cy="-9" r="1.4" />
        <circle cx="-4" cy="10" r="1.3" />
        <circle cx="22" cy="8" r="1.5" />
        <circle cx="-22" cy="6" r="1.2" />
      </g>
    </g>
  )
}

function Umbrella({
  x,
  y,
  rotate = 0,
}: {
  x: number
  y: number
  rotate?: number
}) {
  const r = 46
  const pts = [180, 210, 240, 270, 300, 330, 360].map((deg) => {
    const a = (deg * Math.PI) / 180
    return [Math.cos(a) * r, Math.sin(a) * r] as const
  })
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d="M 0 0 L 0 86"
        stroke="#D8B488"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {pts.slice(0, 6).map(([x1, y1], i) => {
        const [x2, y2] = pts[i + 1]
        return (
          <path
            key={i}
            d={`M 0 0 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
            fill={i % 2 === 0 ? '#B85D32' : '#F6F1E7'}
            stroke="#7A3D20"
            strokeWidth="1.2"
            strokeOpacity="0.35"
            strokeLinejoin="round"
          />
        )
      })}
      <circle cx="0" cy="0" r="2.6" fill="#7A3D20" />
      <circle cx="0" cy={-r - 2} r="2.6" fill="#F6F1E7" />
    </g>
  )
}

function Bubble({
  x,
  y,
  r = 3,
  o = 0.4,
}: {
  x: number
  y: number
  r?: number
  o?: number
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFFFF" fillOpacity={o * 0.45} />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={o}
        strokeWidth="1"
      />
    </g>
  )
}

/* ─────────────────────── 1. Atlantic Shrimp Salad ──────────────────────── */

const SALAD_TOMATOES: Array<[number, number, number]> = [
  [100, 190, 11],
  [224, 178, 10],
  [130, 222, 9.5],
  [188, 154, 10],
  [234, 202, 8.5],
]

const ATLANTIC_SHRIMP_SALAD: Illustration = {
  back: (
    <>
      <defs>
        <linearGradient id="sh-bowl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="0.55" stopColor="#F0E6D2" />
          <stop offset="1" stopColor="#D3C1A0" />
        </linearGradient>
        <linearGradient id="sh-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E4A36" />
          <stop offset="1" stopColor="#1B2A20" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="270" rx="110" ry="20" fill="#0B140F" opacity="0.32" />
      <ellipse cx="160" cy="193" rx="124" ry="85" fill="url(#sh-bowl)" />
      <ellipse cx="160" cy="185" rx="108" ry="70" fill="url(#sh-inside)" />
      <ellipse
        cx="160"
        cy="185"
        rx="108"
        ry="70"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2.5"
      />
      <path
        d="M 54 222 Q 160 300 266 222"
        fill="none"
        stroke="#B85D32"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </>
  ),
  mid: (
    <>
      <defs>
        <linearGradient id="sh-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8FBE6B" />
          <stop offset="1" stopColor="#3F6B3F" />
        </linearGradient>
        <linearGradient id="sh-leaf2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6FA357" />
          <stop offset="1" stopColor="#2F5A32" />
        </linearGradient>
      </defs>
      <g>
        <ellipse
          cx="108"
          cy="174"
          rx="42"
          ry="26"
          fill="url(#sh-leaf2)"
          transform="rotate(-18 108 174)"
        />
        <ellipse
          cx="208"
          cy="170"
          rx="42"
          ry="26"
          fill="url(#sh-leaf)"
          transform="rotate(14 208 170)"
        />
        <ellipse cx="160" cy="198" rx="56" ry="32" fill="url(#sh-leaf2)" />
        <ellipse
          cx="130"
          cy="210"
          rx="36"
          ry="22"
          fill="url(#sh-leaf)"
          transform="rotate(-8 130 210)"
        />
        <ellipse
          cx="198"
          cy="208"
          rx="36"
          ry="22"
          fill="url(#sh-leaf)"
          transform="rotate(10 198 208)"
        />
        <ellipse cx="160" cy="170" rx="46" ry="24" fill="url(#sh-leaf)" />
        <ellipse
          cx="88"
          cy="196"
          rx="20"
          ry="14"
          fill="#7FAE60"
          transform="rotate(-30 88 196)"
        />
        <ellipse
          cx="232"
          cy="192"
          rx="20"
          ry="14"
          fill="#5C8A4C"
          transform="rotate(28 232 192)"
        />
      </g>
      <g
        fill="none"
        stroke="#24492A"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      >
        <path d="M 82 168 Q 102 156 126 166" />
        <path d="M 178 154 Q 202 146 228 162" />
        <path d="M 132 202 Q 160 216 190 202" />
        <path d="M 106 212 Q 124 224 146 218" />
        <path d="M 180 216 Q 200 224 220 212" />
        <path d="M 140 168 Q 160 158 180 168" />
      </g>
      {/* cucumber slices */}
      <g>
        <circle cx="116" cy="198" r="15" fill="#D9EDB9" />
        <circle
          cx="116"
          cy="198"
          r="15"
          fill="none"
          stroke="#5E9A4C"
          strokeWidth="3.5"
        />
        <circle cx="116" cy="198" r="5" fill="#F0F7DE" />
        <path
          d="M 116 188 L 116 193 M 123 194 L 119 197 M 123 202 L 119 199 M 116 208 L 116 203 M 109 202 L 113 199 M 109 194 L 113 197"
          stroke="#8FB976"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <g>
        <circle cx="214" cy="190" r="14" fill="#D9EDB9" />
        <circle
          cx="214"
          cy="190"
          r="14"
          fill="none"
          stroke="#5E9A4C"
          strokeWidth="3.5"
        />
        <circle cx="214" cy="190" r="4.6" fill="#F0F7DE" />
        <path
          d="M 214 181 L 214 186 M 221 187 L 217 189 M 221 194 L 216 192 M 214 199 L 214 195 M 207 194 L 211 192 M 207 187 L 211 189"
          stroke="#8FB976"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </>
  ),
  front: (
    <>
      <defs>
        <radialGradient id="sh-tomato" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FF7A55" />
          <stop offset="0.6" stopColor="#E23E2B" />
          <stop offset="1" stopColor="#A61D1B" />
        </radialGradient>
        <linearGradient id="sh-avo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D7E98B" />
          <stop offset="0.6" stopColor="#A8CC63" />
          <stop offset="1" stopColor="#6E9B3F" />
        </linearGradient>
      </defs>
      {/* citrus-herb dressing drizzle */}
      <path
        d="M 100 184 Q 122 166 144 178 T 186 174 T 226 190"
        fill="none"
        stroke="#FBF2D8"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.88"
      />
      {/* avocado fan */}
      <g transform="translate(168 226)">
        {[-22, 0, 22].map((a, i) => (
          <g key={a} transform={`rotate(${a}) scale(${1 - i * 0.06})`}>
            <path
              d="M 0 0 C 14 -24 46 -28 64 -8 C 48 10 16 14 0 0 Z"
              fill="url(#sh-avo)"
              stroke="#4E7A36"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M 9 -2 C 24 -14 44 -14 56 -6"
              fill="none"
              stroke="#EFF6BE"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>
        ))}
      </g>
      {/* cherry tomatoes */}
      {SALAD_TOMATOES.map(([x, y, r], i) => (
        <g key={i}>
          <ellipse
            cx={x}
            cy={y + 2}
            rx={r}
            ry={r * 0.85}
            fill="#0B140F"
            opacity="0.18"
          />
          <circle cx={x} cy={y} r={r} fill="url(#sh-tomato)" />
          <ellipse
            cx={x - r * 0.35}
            cy={y - r * 0.35}
            rx={r * 0.3}
            ry={r * 0.18}
            fill="#FFFFFF"
            opacity="0.55"
            transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.35})`}
          />
          <path
            d={`M ${x - 2.5} ${y - r + 0.5} L ${x} ${y - r - 3} L ${x + 2.5} ${
              y - r + 0.5
            }`}
            fill="#3E6B3A"
          />
        </g>
      ))}
      {/* grilled shrimp */}
      <Shrimp x={122} y={174} rotate={-30} />
      <Shrimp x={202} y={170} rotate={28} />
      <Shrimp x={160} y={196} rotate={6} scale={0.95} />
      <Shrimp x={212} y={214} rotate={118} scale={0.76} />
      {/* lemon wedge */}
      <g transform="translate(88 166) rotate(-34)">
        <path
          d="M -24 0 A 24 24 0 0 1 24 0 Z"
          fill="#FFD86B"
          stroke="#F2B33A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M -15 0 L 0 -16 L 15 0 M 0 0 L 0 -16 M -8 0 L -4 -15 M 8 0 L 4 -15"
          stroke="#FFF3C4"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M -26 0 A 26 26 0 0 1 26 0"
          fill="none"
          stroke="#F2B33A"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      {/* herb leaves */}
      <g fill="#3F7A46">
        <path d="M 150 150 C 144 142 148 134 158 132 C 160 140 158 146 150 150 Z" />
        <path d="M 150 150 C 158 152 162 158 160 166 C 152 162 148 156 150 150 Z" />
        <path d="M 186 232 C 180 224 184 216 194 214 C 196 222 194 228 186 232 Z" />
      </g>
    </>
  ),
}

/* ─────────────────────────── 2. English Breakfast ──────────────────────── */

const EB_BEANS: Array<[number, number, number]> = [
  [134, 190, -18],
  [148, 184, 12],
  [162, 188, -8],
  [176, 194, 20],
  [140, 200, 8],
  [154, 198, -14],
  [168, 204, 10],
  [182, 206, -4],
  [146, 212, 14],
  [160, 214, -10],
  [136, 208, -6],
]

const ENGLISH_BREAKFAST: Illustration = {
  back: (
    <>
      <defs>
        <linearGradient id="eb-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFEFA" />
          <stop offset="0.6" stopColor="#F3EAD8" />
          <stop offset="1" stopColor="#D6C7AB" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="270" rx="110" ry="20" fill="#0B140F" opacity="0.32" />
      <ellipse cx="160" cy="193" rx="126" ry="86" fill="url(#eb-plate)" />
      <ellipse cx="160" cy="188" rx="104" ry="68" fill="#FBF6EA" />
      <ellipse
        cx="160"
        cy="188"
        rx="104"
        ry="68"
        fill="none"
        stroke="#DCCBAE"
        strokeWidth="2.5"
      />
    </>
  ),
  mid: (
    <>
      <defs>
        <linearGradient id="eb-crust" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D0913F" />
          <stop offset="1" stopColor="#B06E28" />
        </linearGradient>
        <linearGradient id="eb-toast" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8D68C" />
          <stop offset="1" stopColor="#E2AE58" />
        </linearGradient>
        <linearGradient id="eb-sausage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C96A3C" />
          <stop offset="0.55" stopColor="#A44D28" />
          <stop offset="1" stopColor="#7C3418" />
        </linearGradient>
      </defs>
      {/* toast 1 (under) */}
      <g transform="translate(186 150) rotate(-12)">
        <path
          d="M -40 26 L -34 -14 Q -32 -24 -22 -22 L 34 -22 Q 44 -22 42 -10 L 34 26 Z"
          fill="url(#eb-crust)"
        />
        <path
          d="M -32 20 L -27 -11 Q -26 -17 -19 -16 L 30 -16 Q 36 -16 35 -9 L 28 20 Z"
          fill="url(#eb-toast)"
        />
        <path
          d="M -18 -6 L 20 -6 M -20 4 L 22 4 M -22 12 L 16 12"
          stroke="#D6A04C"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>
      {/* toast 2 (top) */}
      <g transform="translate(210 164) rotate(16)">
        <path
          d="M -40 26 L -34 -14 Q -32 -24 -22 -22 L 34 -22 Q 44 -22 42 -10 L 34 26 Z"
          fill="url(#eb-crust)"
        />
        <path
          d="M -32 20 L -27 -11 Q -26 -17 -19 -16 L 30 -16 Q 36 -16 35 -9 L 28 20 Z"
          fill="url(#eb-toast)"
        />
        <path
          d="M -18 -6 L 20 -6 M -20 4 L 22 4 M -22 12 L 16 12"
          stroke="#D6A04C"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>
      {/* sausages */}
      <g transform="translate(112 146) rotate(-20)">
        <rect x="-46" y="-13" width="92" height="26" rx="13" fill="url(#eb-sausage)" />
        <rect
          x="-40"
          y="-9"
          width="64"
          height="7"
          rx="3.5"
          fill="#E3915F"
          opacity="0.65"
        />
        <path
          d="M -22 -10 L -14 10 M 2 -10 L 10 10 M 26 -10 L 34 10"
          stroke="#6B2B12"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>
      <g transform="translate(102 178) rotate(-6)">
        <rect x="-46" y="-13" width="92" height="26" rx="13" fill="url(#eb-sausage)" />
        <rect
          x="-40"
          y="-9"
          width="64"
          height="7"
          rx="3.5"
          fill="#E3915F"
          opacity="0.65"
        />
        <path
          d="M -22 -10 L -14 10 M 2 -10 L 10 10 M 26 -10 L 34 10"
          stroke="#6B2B12"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>
      {/* baked beans */}
      <ellipse cx="160" cy="200" rx="54" ry="32" fill="#8F3F1A" />
      <ellipse cx="160" cy="198" rx="50" ry="28" fill="#A34C20" />
      {EB_BEANS.map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse
            cx={x}
            cy={y}
            rx="8.5"
            ry="5.8"
            fill="#DE8438"
            stroke="#A8501F"
            strokeWidth="1.2"
          />
          <ellipse
            cx={x - 2}
            cy={y - 1.6}
            rx="3.4"
            ry="1.6"
            fill="#F5AE68"
            opacity="0.8"
          />
        </g>
      ))}
    </>
  ),
  front: (
    <>
      <defs>
        <radialGradient id="eb-yolk" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFD763" />
          <stop offset="0.6" stopColor="#F2AC22" />
          <stop offset="1" stopColor="#D98A0E" />
        </radialGradient>
      </defs>
      {/* fried egg */}
      <g transform="translate(176 164)">
        <ellipse cx="4" cy="8" rx="44" ry="28" fill="#0B140F" opacity="0.16" />
        <path
          d="M -46 6 C -52 -12 -34 -26 -14 -30 C 4 -38 30 -32 40 -16 C 54 -2 46 18 26 26 C 10 36 -16 36 -30 26 C -40 20 -44 14 -46 6 Z"
          fill="#FFFDF6"
          stroke="#EDE2CC"
          strokeWidth="2"
        />
        <ellipse cx="2" cy="-2" rx="19" ry="17" fill="url(#eb-yolk)" />
        <ellipse
          cx="-5"
          cy="-8"
          rx="8"
          ry="4.6"
          fill="#FFEBA8"
          opacity="0.9"
          transform="rotate(-20 -5 -8)"
        />
      </g>
      {/* cracked pepper & parsley */}
      <g fill="#3F2A1A" opacity="0.6">
        <circle cx="140" cy="164" r="1.4" />
        <circle cx="196" cy="140" r="1.3" />
        <circle cx="214" cy="192" r="1.4" />
        <circle cx="106" cy="206" r="1.3" />
        <circle cx="172" cy="222" r="1.2" />
      </g>
      <g fill="#3F7A46">
        <path d="M 152 138 C 146 130 150 122 160 120 C 162 128 160 134 152 138 Z" />
        <path d="M 152 138 C 160 140 164 146 162 154 C 154 150 150 144 152 138 Z" />
        <ellipse cx="206" cy="216" rx="7" ry="3.4" transform="rotate(-24 206 216)" />
      </g>
      {/* steam */}
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.24"
      >
        <path d="M 114 100 C 104 86 124 74 114 56" />
        <path d="M 162 88 C 152 74 172 62 162 44" />
        <path d="M 208 102 C 198 88 218 76 208 58" />
      </g>
    </>
  ),
}

/* ───────────────────────────── 3. Yam & Eggs ───────────────────────────── */

const YAM_EGG_PEPPERS: Array<[number, number, number, number]> = [
  [106, 168, -20, 1],
  [100, 194, 30, 0],
  [128, 208, -12, -1],
  [136, 182, 14, 1],
  [92, 210, -30, 1],
]

const YAM_AND_EGGS: Illustration = {
  back: (
    <>
      <defs>
        <linearGradient id="ye-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FCFAF4" />
          <stop offset="0.6" stopColor="#EFE7D6" />
          <stop offset="1" stopColor="#CFC1A6" />
        </linearGradient>
        <linearGradient id="ye-yam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F9D476" />
          <stop offset="0.55" stopColor="#EDB247" />
          <stop offset="1" stopColor="#D38F27" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="270" rx="110" ry="20" fill="#0B140F" opacity="0.32" />
      <ellipse cx="160" cy="193" rx="126" ry="86" fill="url(#ye-plate)" />
      <ellipse cx="160" cy="188" rx="106" ry="69" fill="#FBF6EA" />
      <ellipse
        cx="160"
        cy="188"
        rx="106"
        ry="69"
        fill="none"
        stroke="#1F2E24"
        strokeOpacity="0.16"
        strokeWidth="3"
      />
      <path
        d="M 64 160 A 116 78 0 0 1 96 134"
        fill="none"
        stroke="#B85D32"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </>
  ),
  mid: (
    <>
      {/* fried yam slices */}
      <YamSlice x={194} y={164} rotate={24} />
      <YamSlice x={212} y={198} rotate={10} />
      <YamSlice x={188} y={222} rotate={-10} />
      <YamSlice x={220} y={230} rotate={-26} />
      {/* sautéed eggs */}
      <g>
        <ellipse cx="124" cy="196" rx="52" ry="34" fill="#D9A233" opacity="0.45" />
        <ellipse cx="120" cy="190" rx="50" ry="33" fill="#ECBC48" />
        <ellipse cx="106" cy="180" rx="26" ry="18" fill="#F8D96F" />
        <ellipse cx="136" cy="196" rx="23" ry="16" fill="#FBE38F" />
        <ellipse cx="100" cy="200" rx="18" ry="13" fill="#F4CB5A" />
        <ellipse cx="126" cy="172" rx="17" ry="11" fill="#FCE9A6" />
        <ellipse cx="146" cy="208" rx="14" ry="10" fill="#F1C24F" />
        <path
          d="M 92 186 C 102 178 112 182 116 190 M 122 182 C 132 174 142 178 146 186 M 110 204 C 120 198 132 200 138 206"
          fill="none"
          stroke="#D9A233"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>
    </>
  ),
  front: (
    <>
      {/* tomatoes, onions & peppers in the eggs */}
      <g transform="translate(104 172) rotate(-18)">
        <rect x="-8" y="-5" width="16" height="10" rx="3.5" fill="#D9432F" />
        <rect x="-5" y="-3" width="7" height="3" rx="1.5" fill="#F58C74" opacity="0.8" />
      </g>
      <g transform="translate(132 190) rotate(22)">
        <rect x="-8" y="-5" width="16" height="10" rx="3.5" fill="#C93524" />
        <rect x="-5" y="-3" width="7" height="3" rx="1.5" fill="#F58C74" opacity="0.8" />
      </g>
      <g transform="translate(118 206) rotate(-8)">
        <rect x="-7" y="-4.5" width="14" height="9" rx="3.5" fill="#E2503A" />
      </g>
      <path
        d="M 92 196 C 102 190 112 192 120 198 M 140 178 C 146 174 152 176 156 182"
        fill="none"
        stroke="#F3ECDD"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {YAM_EGG_PEPPERS.map(([x, y, r, kind], i) =>
        kind === 0 ? (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="8"
            ry="4"
            fill="#F3ECDD"
            stroke="#D8CDB8"
            strokeWidth="1.2"
            transform={`rotate(${r} ${x} ${y})`}
          />
        ) : kind === 1 ? (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path
              d="M -9 0 Q 0 -7 9 0 Q 0 7 -9 0 Z"
              fill="#4F8B4A"
            />
            <path d="M -5 0 L 5 0" stroke="#7FB36C" strokeWidth="1.6" />
          </g>
        ) : (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-7" y="-4.5" width="14" height="9" rx="3.5" fill="#D9432F" />
            <rect x="-4" y="-2.5" width="6" height="2.6" rx="1.3" fill="#F58C74" opacity="0.8" />
          </g>
        ),
      )}
      {/* parsley & steam */}
      <g fill="#3F7A46">
        <path d="M 158 152 C 152 144 156 136 166 134 C 168 142 166 148 158 152 Z" />
        <ellipse cx="146" cy="218" rx="7" ry="3.2" transform="rotate(20 146 218)" />
        <ellipse cx="216" cy="150" rx="6.5" ry="3" transform="rotate(-30 216 150)" />
      </g>
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.24"
      >
        <path d="M 108 110 C 98 96 118 84 108 66" />
        <path d="M 154 100 C 144 86 164 74 154 56" />
        <path d="M 200 112 C 190 98 210 86 200 68" />
      </g>
    </>
  ),
}

/* ───────────────────────── 4. Passion Sunrise ──────────────────────────── */

const PASSION_SUNRISE: Illustration = {
  back: (
    <>
      <defs>
        <radialGradient id="ps-glow" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0" stopColor="#FFB04A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFB04A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ps-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.26" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="150" r="122" fill="url(#ps-glow)" />
      <ellipse cx="160" cy="270" rx="64" ry="14" fill="#0B140F" opacity="0.35" />
      <path
        d="M 130 54 C 132 110 140 190 141 244 Q 143 262 160 262 Q 177 262 179 244 C 180 190 188 110 190 54 Z"
        fill="url(#ps-glass)"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
    </>
  ),
  mid: (
    <>
      <defs>
        <linearGradient id="ps-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD36B" />
          <stop offset="0.28" stopColor="#FFA63D" />
          <stop offset="0.62" stopColor="#F2682E" />
          <stop offset="0.85" stopColor="#D9382F" />
          <stop offset="1" stopColor="#B81F2E" />
        </linearGradient>
      </defs>
      <path
        d="M 137 96 C 138 130 143 180 144 240 Q 146 256 160 256 Q 174 256 176 240 C 177 180 182 130 183 96 Z"
        fill="url(#ps-liquid)"
      />
      <ellipse cx="160" cy="96" rx="23" ry="6" fill="#FFE08A" />
      <path
        d="M 138 168 Q 150 160 160 168 T 182 166"
        fill="none"
        stroke="#FFC55C"
        strokeWidth="3"
        opacity="0.5"
      />
      <path
        d="M 140 206 Q 152 198 160 206 T 180 204"
        fill="none"
        stroke="#FF8A5A"
        strokeWidth="3"
        opacity="0.45"
      />
      <g fill="#FFFFFF" opacity="0.32">
        <rect
          x="142"
          y="108"
          width="17"
          height="17"
          rx="4"
          transform="rotate(-14 150 116)"
        />
        <rect
          x="160"
          y="122"
          width="18"
          height="18"
          rx="4"
          transform="rotate(16 169 131)"
        />
        <rect
          x="146"
          y="142"
          width="16"
          height="16"
          rx="4"
          transform="rotate(8 154 150)"
        />
      </g>
      <Bubble x={152} y={188} r={3.4} o={0.5} />
      <Bubble x={170} y={176} r={2.4} o={0.5} />
      <Bubble x={166} y={222} r={2.8} o={0.45} />
      <Bubble x={151} y={234} r={2} o={0.45} />
    </>
  ),
  front: (
    <>
      {/* straw */}
      <g transform="rotate(14 175 150)">
        <rect
          x="170"
          y="16"
          width="10"
          height="176"
          rx="5"
          fill="#FFF4E2"
          stroke="#E6D3B8"
          strokeWidth="1.5"
        />
        <g fill="#B85D32">
          <rect x="170" y="28" width="10" height="9" />
          <rect x="170" y="50" width="10" height="9" />
          <rect x="170" y="72" width="10" height="9" />
          <rect x="170" y="94" width="10" height="9" />
          <rect x="170" y="116" width="10" height="9" />
          <rect x="170" y="138" width="10" height="9" />
          <rect x="170" y="160" width="10" height="9" />
          <rect x="170" y="182" width="10" height="9" />
        </g>
      </g>
      {/* glass highlights */}
      <path
        d="M 137 78 C 138 120 143 180 144 234"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M 181 90 C 180 122 177 158 176 192"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="160"
        cy="54"
        rx="30"
        ry="7"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.78"
        strokeWidth="2.5"
      />
      {/* orange slice on the rim */}
      <g transform="translate(193 74) rotate(16)">
        <circle r="26" fill="#F2912A" />
        <circle r="22" fill="#FFE4A6" />
        <circle r="19.5" fill="#FFB43B" />
        <g stroke="#FFE9B8" strokeWidth="2.4" strokeLinecap="round">
          <path d="M 0 0 L 0 -19" />
          <path d="M 0 0 L 16 -10" />
          <path d="M 0 0 L 16 10" />
          <path d="M 0 0 L 0 19" />
          <path d="M 0 0 L -16 10" />
          <path d="M 0 0 L -16 -10" />
        </g>
        <circle r="2.6" fill="#FFF3D2" />
      </g>
      {/* mint sprig */}
      <g transform="translate(136 86)">
        <path d="M 0 0 C -10 -10 -8 -22 6 -28 C 10 -14 8 -4 0 0 Z" fill="#4F8B4A" />
        <path d="M 0 0 C 10 -6 20 -4 26 6 C 14 10 4 8 0 0 Z" fill="#3F7A46" />
        <path d="M 0 0 C -12 2 -20 10 -22 20" fill="none" stroke="#2F5A32" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <Bubble x={150} y={92} r={3} o={0.55} />
      <Bubble x={171} y={84} r={2.2} o={0.5} />
    </>
  ),
}

/* ────────────────────────────── 5. CHAPMAN ─────────────────────────────── */

const CHAPMAN: Illustration = {
  back: (
    <>
      <defs>
        <radialGradient id="ch-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F2603A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F2603A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ch-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.26" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="160" r="122" fill="url(#ch-glow)" />
      <ellipse cx="160" cy="272" rx="78" ry="14" fill="#0B140F" opacity="0.35" />
      {/* foot + stem */}
      <ellipse
        cx="160"
        cy="251"
        rx="48"
        ry="10"
        fill="url(#ch-glass)"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      <path
        d="M 153 186 L 154 246 Q 160 252 166 246 L 167 186 Z"
        fill="#FFFFFF"
        fillOpacity="0.2"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* bowl back */}
      <path
        d="M 94 90 C 92 142 124 178 153 186 L 167 186 C 196 178 228 142 226 90 Z"
        fill="url(#ch-glass)"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
    </>
  ),
  mid: (
    <>
      <defs>
        <linearGradient id="ch-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F89443" />
          <stop offset="0.45" stopColor="#E24A2B" />
          <stop offset="1" stopColor="#9E1B28" />
        </linearGradient>
        <radialGradient id="ch-lemon" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFF08A" />
          <stop offset="1" stopColor="#F2C62F" />
        </radialGradient>
      </defs>
      <path
        d="M 102 100 C 100 140 128 172 155 181 L 165 181 C 192 172 220 140 218 100 Z"
        fill="url(#ch-liquid)"
      />
      <ellipse cx="160" cy="100" rx="58" ry="13" fill="#F9A24C" />
      <ellipse cx="160" cy="100" rx="58" ry="13" fill="none" stroke="#FFD08F" strokeWidth="2" opacity="0.7" />
      <path
        d="M 108 132 Q 134 146 160 134 T 212 132"
        fill="none"
        stroke="#FF8B52"
        strokeWidth="3"
        opacity="0.45"
      />
      {/* ice */}
      <g fill="#FFFFFF" opacity="0.3">
        <rect x="132" y="106" width="18" height="18" rx="4" transform="rotate(-12 141 115)" />
        <rect x="164" y="104" width="18" height="18" rx="4" transform="rotate(14 173 113)" />
        <rect x="148" y="126" width="17" height="17" rx="4" transform="rotate(6 156 134)" />
      </g>
      {/* cucumber slices inside */}
      <g>
        <circle cx="130" cy="144" r="13" fill="#CFE6A8" opacity="0.92" />
        <circle cx="130" cy="144" r="13" fill="none" stroke="#4E8A44" strokeWidth="3" opacity="0.9" />
        <circle cx="130" cy="144" r="4.4" fill="#EAF4D2" />
      </g>
      <g>
        <circle cx="192" cy="142" r="12" fill="#CFE6A8" opacity="0.92" />
        <circle cx="192" cy="142" r="12" fill="none" stroke="#4E8A44" strokeWidth="3" opacity="0.9" />
        <circle cx="192" cy="142" r="4" fill="#EAF4D2" />
      </g>
      {/* lemon slice inside */}
      <g transform="translate(160 160)">
        <circle r="16" fill="url(#ch-lemon)" />
        <circle r="16" fill="none" stroke="#F7E27A" strokeWidth="2.5" />
        <g stroke="#FFF7C8" strokeWidth="1.8" strokeLinecap="round">
          <path d="M 0 0 L 0 -12" />
          <path d="M 0 0 L 10 -6" />
          <path d="M 0 0 L 10 6" />
          <path d="M 0 0 L 0 12" />
          <path d="M 0 0 L -10 6" />
          <path d="M 0 0 L -10 -6" />
        </g>
      </g>
      <Bubble x={140} y={162} r={3} o={0.5} />
      <Bubble x={178} y={164} r={2.4} o={0.5} />
      <Bubble x={152} y={172} r={2} o={0.45} />
    </>
  ),
  front: (
    <>
      {/* straw */}
      <g transform="rotate(-15 152 150)">
        <rect
          x="146"
          y="16"
          width="10"
          height="150"
          rx="5"
          fill="#FFF6E8"
          stroke="#E6D3B8"
          strokeWidth="1.5"
        />
        <g fill="#2F5A3E">
          <rect x="146" y="28" width="10" height="9" />
          <rect x="146" y="50" width="10" height="9" />
          <rect x="146" y="72" width="10" height="9" />
          <rect x="146" y="94" width="10" height="9" />
          <rect x="146" y="116" width="10" height="9" />
          <rect x="146" y="138" width="10" height="9" />
        </g>
      </g>
      {/* highlights */}
      <path
        d="M 103 104 C 103 138 126 166 148 177"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M 219 108 C 217 136 202 156 186 168"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="160"
        cy="90"
        rx="66"
        ry="16"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.78"
        strokeWidth="2.5"
      />
      {/* lemon wheel on rim */}
      <g transform="translate(210 80) rotate(20)">
        <circle r="26" fill="#F2C62F" />
        <circle r="22.5" fill="#FFF4B8" />
        <circle r="19" fill="#FBDD4E" />
        <g stroke="#FFF7C8" strokeWidth="2.4" strokeLinecap="round">
          <path d="M 0 0 L 0 -18" />
          <path d="M 0 0 L 15.5 -9.5" />
          <path d="M 0 0 L 15.5 9.5" />
          <path d="M 0 0 L 0 18" />
          <path d="M 0 0 L -15.5 9.5" />
          <path d="M 0 0 L -15.5 -9.5" />
        </g>
        <circle r="2.6" fill="#FFFBE0" />
      </g>
      {/* cucumber slice on rim */}
      <g transform="translate(110 82) rotate(-14)">
        <circle r="22" fill="#D9EDB9" />
        <circle r="22" fill="none" stroke="#3F7A46" strokeWidth="5" />
        <circle r="15" fill="#E9F4D3" />
        <g fill="#B6D78E">
          <ellipse cx="0" cy="-8" rx="2.4" ry="4" />
          <ellipse cx="7" cy="-1" rx="2.4" ry="4" transform="rotate(55 7 -1)" />
          <ellipse cx="2" cy="8" rx="2.4" ry="4" transform="rotate(150 2 8)" />
          <ellipse cx="-7" cy="2" rx="2.4" ry="4" transform="rotate(-60 -7 2)" />
        </g>
      </g>
      {/* mint + bubbles */}
      <g fill="#3F7A46" transform="translate(148 84)">
        <path d="M 0 0 C -6 -10 -2 -20 8 -24 C 10 -12 8 -4 0 0 Z" />
        <path d="M 0 0 C 8 -4 16 -2 20 6 C 10 8 2 6 0 0 Z" />
      </g>
      <Bubble x={142} y={94} r={3} o={0.5} />
      <Bubble x={176} y={110} r={3.4} o={0.5} />
    </>
  ),
}

/* ──────────────────────────── 6. Virgin Colada ─────────────────────────── */

const VIRGIN_COLADA: Illustration = {
  back: (
    <>
      <defs>
        <radialGradient id="vc-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vc-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.36" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="160" r="124" fill="url(#vc-glow)" />
      <ellipse cx="160" cy="270" rx="62" ry="14" fill="#0B140F" opacity="0.35" />
      <path
        d="M 132 46 L 130 64 C 126 98 100 112 100 164 C 100 214 138 228 146 262 L 174 262 C 182 228 220 214 220 164 C 220 112 194 98 190 64 L 188 46 Z"
        fill="url(#vc-glass)"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
    </>
  ),
  mid: (
    <>
      <defs>
        <linearGradient id="vc-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF4" />
          <stop offset="0.4" stopColor="#FFF1CF" />
          <stop offset="0.8" stopColor="#F6DB9A" />
          <stop offset="1" stopColor="#EBC470" />
        </linearGradient>
      </defs>
      <path
        d="M 134 68 C 130 100 104 114 104 164 C 104 208 138 224 148 256 L 172 256 C 182 224 216 208 216 164 C 216 114 190 100 186 68 Z"
        fill="url(#vc-liquid)"
      />
      <ellipse cx="160" cy="68" rx="26" ry="6.5" fill="#FFFEFA" />
      {/* coconut cream swirls */}
      <path
        d="M 116 150 C 136 132 170 168 204 146"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M 112 190 C 138 176 176 206 208 186"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M 128 222 C 148 212 172 230 194 218"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* ice */}
      <g fill="#FFFFFF" opacity="0.4">
        <rect x="126" y="98" width="18" height="18" rx="4" transform="rotate(-14 135 107)" />
        <rect x="168" y="104" width="19" height="19" rx="4" transform="rotate(12 177 113)" />
        <rect x="140" y="122" width="17" height="17" rx="4" transform="rotate(4 148 130)" />
        <rect x="176" y="140" width="16" height="16" rx="4" transform="rotate(-10 184 148)" />
      </g>
      {/* coconut flakes */}
      <g fill="#FFFFFF" opacity="0.85">
        <ellipse cx="126" cy="164" rx="5.5" ry="2" transform="rotate(-24 126 164)" />
        <ellipse cx="150" cy="182" rx="5" ry="1.8" transform="rotate(18 150 182)" />
        <ellipse cx="196" cy="170" rx="5.5" ry="2" transform="rotate(30 196 170)" />
        <ellipse cx="178" cy="210" rx="5" ry="1.8" transform="rotate(-16 178 210)" />
        <ellipse cx="138" cy="206" rx="4.6" ry="1.8" transform="rotate(10 138 206)" />
      </g>
      <Bubble x={160} y={150} r={3} o={0.45} />
      <Bubble x={120} y={200} r={2.6} o={0.45} />
      <Bubble x={202} y={202} r={2.2} o={0.4} />
    </>
  ),
  front: (
    <>
      {/* cocktail umbrella (left) */}
      <Umbrella x={116} y={84} rotate={-16} />
      {/* striped paper straw */}
      <g transform="rotate(13 176 150)">
        <rect
          x="172"
          y="14"
          width="11"
          height="172"
          rx="5.5"
          fill="#F6F1E7"
          stroke="#D9CDB6"
          strokeWidth="1.5"
        />
        <g fill="#1F2E24">
          <rect x="172" y="26" width="11" height="10" />
          <rect x="172" y="48" width="11" height="10" />
          <rect x="172" y="70" width="11" height="10" />
          <rect x="172" y="92" width="11" height="10" />
          <rect x="172" y="114" width="11" height="10" />
          <rect x="172" y="136" width="11" height="10" />
          <rect x="172" y="158" width="11" height="10" />
          <rect x="172" y="180" width="11" height="10" />
        </g>
      </g>
      {/* highlights */}
      <path
        d="M 106 152 C 106 126 118 112 128 96"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M 112 210 C 116 228 128 242 140 252"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M 212 132 C 212 156 206 176 196 194"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.3"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="160"
        cy="46"
        rx="28"
        ry="6.5"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.8"
        strokeWidth="2.5"
      />
      {/* pineapple wedge on rim */}
      <g transform="translate(196 70) rotate(18)">
        <path
          d="M -26 10 L 0 -30 L 26 10 Q 0 24 -26 10 Z"
          fill="#FFD24D"
          stroke="#E9A92E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M -12 -6 L 0 -26 M 6 -8 L 2 -26" stroke="#F5BC3B" strokeWidth="2.5" strokeLinecap="round" />
        <g fill="#3F7A46">
          <path d="M 0 -30 C -6 -46 -2 -56 6 -64 C 8 -50 6 -40 2 -30 Z" />
          <path d="M 2 -30 C 10 -44 20 -50 30 -52 C 22 -40 14 -34 6 -28 Z" />
          <path d="M -2 -30 C -10 -46 -22 -50 -32 -50 C -24 -38 -14 -32 -6 -28 Z" />
        </g>
      </g>
      {/* mint sprig */}
      <g transform="translate(152 72)">
        <path d="M 0 0 C -8 -8 -6 -18 4 -22 C 8 -12 6 -4 0 0 Z" fill="#4F8B4A" />
        <path d="M 0 0 C 8 -4 16 -2 20 6 C 10 8 3 6 0 0 Z" fill="#3F7A46" />
      </g>
      <Bubble x={146} y={94} r={2.8} o={0.55} />
      <Bubble x={166} y={88} r={2} o={0.5} />
    </>
  ),
}

/* ─────────────────────────────── fallbacks ──────────────────────────────── */

const FOOD_FALLBACK: Illustration = {
  back: (
    <>
      <defs>
        <linearGradient id="fb-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFEFA" />
          <stop offset="1" stopColor="#D3C4A8" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="270" rx="110" ry="20" fill="#0B140F" opacity="0.3" />
      <ellipse cx="160" cy="193" rx="126" ry="86" fill="url(#fb-plate)" />
      <ellipse cx="160" cy="188" rx="104" ry="68" fill="#FBF6EA" />
      <ellipse cx="160" cy="188" rx="104" ry="68" fill="none" stroke="#DCCBAE" strokeWidth="2.5" />
    </>
  ),
  mid: (
    <>
      <ellipse cx="140" cy="190" rx="56" ry="36" fill="#E9C46A" />
      <ellipse cx="132" cy="180" rx="34" ry="22" fill="#F6DC94" />
      <ellipse cx="200" cy="186" rx="42" ry="26" fill="#4E7B45" />
      <ellipse cx="214" cy="196" rx="28" ry="17" fill="#6B9B55" />
    </>
  ),
  front: (
    <>
      <circle cx="206" cy="174" r="12" fill="#D9432F" />
      <ellipse cx="202" cy="170" rx="4" ry="2.4" fill="#FFFFFF" opacity="0.5" />
      <path d="M 110 208 C 126 196 142 210 158 198" fill="none" stroke="#3F7A46" strokeWidth="4" strokeLinecap="round" />
      <g fill="#3F7A46">
        <path d="M 170 150 C 164 142 168 134 178 132 C 180 140 178 146 170 150 Z" />
      </g>
    </>
  ),
}

const DRINK_FALLBACK: Illustration = {
  back: (
    <>
      <defs>
        <radialGradient id="fbd-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9FD3A8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#9FD3A8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fbd-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.26" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="150" r="118" fill="url(#fbd-glow)" />
      <ellipse cx="160" cy="270" rx="60" ry="13" fill="#0B140F" opacity="0.35" />
      <path
        d="M 128 56 L 140 246 Q 142 262 160 262 Q 178 262 180 246 L 192 56 Z"
        fill="url(#fbd-glass)"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
    </>
  ),
  mid: (
    <>
      <defs>
        <linearGradient id="fbd-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8EF9E" />
          <stop offset="0.5" stopColor="#8FC96B" />
          <stop offset="1" stopColor="#3F7A46" />
        </linearGradient>
      </defs>
      <path
        d="M 135 100 L 144 240 Q 146 255 160 255 Q 174 255 176 240 L 185 100 Z"
        fill="url(#fbd-liquid)"
      />
      <ellipse cx="160" cy="100" rx="25" ry="6.5" fill="#E6F5BC" />
      <g fill="#FFFFFF" opacity="0.32">
        <rect x="144" y="114" width="17" height="17" rx="4" transform="rotate(-12 152 122)" />
        <rect x="160" y="132" width="17" height="17" rx="4" transform="rotate(14 168 140)" />
      </g>
      <g fill="#2F5A3E">
        <path d="M 152 160 C 144 152 148 142 160 140 C 162 150 160 156 152 160 Z" />
        <path d="M 166 196 C 158 188 162 178 174 176 C 176 186 174 192 166 196 Z" />
      </g>
    </>
  ),
  front: (
    <>
      <path d="M 136 82 L 144 236" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="160" cy="56" rx="32" ry="7" fill="none" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="2.5" />
      <g transform="translate(194 78) rotate(18)">
        <circle r="25" fill="#4E8A44" />
        <circle r="20" fill="#D9EDB9" />
        <circle r="14" fill="#EFF7DD" />
        <circle r="3" fill="#B6D78E" />
      </g>
      <g fill="#FFFFFF" opacity="0.35">
        <path d="M 114 118 C 110 92 150 92 150 70 C 150 92 128 96 122 118 Z" />
      </g>
    </>
  ),
}

const ILLUSTRATIONS: Record<string, Illustration> = {
  'atlantic-shrimp-salad': ATLANTIC_SHRIMP_SALAD,
  'english-breakfast': ENGLISH_BREAKFAST,
  'yam-and-eggs': YAM_AND_EGGS,
  'passion-sunrise': PASSION_SUNRISE,
  chapman: CHAPMAN,
  'virgin-colada': VIRGIN_COLADA,
}

function getIllustration(id: string, kind: MenuCategory = 'food'): Illustration {
  return (
    ILLUSTRATIONS[id] ?? (kind === 'drinks' ? DRINK_FALLBACK : FOOD_FALLBACK)
  )
}

/** One depth layer as a standalone SVG (used by the 3D turntable stage). */
export function IllustrationLayer({
  id,
  kind,
  part,
  className,
}: {
  id: string
  kind?: MenuCategory
  part: IllustrationPart
  className?: string
}) {
  const art = getIllustration(id, kind)
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {art[part]}
    </svg>
  )
}

/** Flat stack of all three layers (used as graceful image placeholders). */
export function DishArt({
  id,
  kind,
  className,
}: {
  id: string
  kind?: MenuCategory
  className?: string
}) {
  return (
    <div className={`relative ${className ?? ''}`} aria-hidden="true">
      <IllustrationLayer
        id={id}
        kind={kind}
        part="back"
        className="absolute inset-0 h-full w-full"
      />
      <IllustrationLayer
        id={id}
        kind={kind}
        part="mid"
        className="absolute inset-0 h-full w-full"
      />
      <IllustrationLayer
        id={id}
        kind={kind}
        part="front"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  )
}
