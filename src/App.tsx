import {
  useId,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Menu,
  MessagesSquare,
  QrCode,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react'

/*
 * Content rule for this page: describe only what the DxMIP application
 * repository actually implements. See PRODUCT.md and
 * docs/ARCHITECTURE-EVIDENCE.md before adding a claim.
 */

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

function Crosshairs({ light = false }: { light?: boolean }) {
  const tone = light ? 'crosshair crosshair-light' : 'crosshair'
  return (
    <>
      <span aria-hidden className={`${tone} -left-[6px] -top-[6px]`} />
      <span aria-hidden className={`${tone} -right-[6px] -top-[6px]`} />
      <span aria-hidden className={`${tone} -bottom-[6px] -left-[6px]`} />
      <span aria-hidden className={`${tone} -bottom-[6px] -right-[6px]`} />
    </>
  )
}

function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" fill="#0F172A" />
      <rect x="6.5" y="6.5" width="19" height="19" fill="none" stroke="#F8FAFC" strokeWidth="2" />
      <rect x="12" y="12" width="13.5" height="13.5" fill="#0284C7" />
      <circle cx="12" cy="12" r="2.5" fill="#F59E0B" />
    </svg>
  )
}

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost-dark'
  className?: string
  icon?: ReactNode
  onClick?: () => void
}

function ButtonLink({ href, children, variant = 'primary', className = '', icon, onClick }: ButtonProps) {
  const base =
    'group inline-flex min-h-11 items-center justify-center gap-2 border px-5 font-mono text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors duration-150 ease-out active:translate-y-px'
  const styles = {
    primary: 'border-ink bg-amber text-ink hover:bg-amber-hover',
    secondary: 'border-ink bg-sheet text-ink hover:bg-blueprint-tint',
    'ghost-dark': 'border-slate-tint/60 bg-transparent text-paper hover:border-paper hover:bg-white/5',
  }[variant]
  return (
    <a href={href} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
      {icon ?? (
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      )}
    </a>
  )
}

/** Title-block heading row: mono designation in the gutter cell, headline in the main cell. */
function SectionHead({
  tag,
  title,
  lede,
  id,
  dark = false,
}: {
  tag: string
  title: ReactNode
  lede?: ReactNode
  id: string
  dark?: boolean
}) {
  return (
    <div
      className={`grid gap-y-4 border-b pb-10 md:grid-cols-12 md:gap-x-6 ${dark ? 'border-ink-2' : 'border-hairline'}`}
    >
      <p
        className={`font-mono text-xs font-medium uppercase tracking-[0.08em] md:col-span-3 md:pt-2 ${
          dark ? 'text-slate-tint' : 'text-blueprint-text'
        }`}
      >
        {tag}
      </p>
      <div className="md:col-span-9">
        <h2
          id={id}
          className={`display max-w-[22ch] text-[clamp(1.75rem,3.2vw,2.625rem)] leading-[1.05] ${
            dark ? 'text-paper' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {lede ? (
          <p className={`mt-4 max-w-[62ch] text-[17px] leading-relaxed ${dark ? 'text-slate-tint' : 'text-ink-3'}`}>
            {lede}
          </p>
        ) : null}
      </div>
    </div>
  )
}

/** Conversation topics. Shared by the challenge cards and the enquiry form so a card can pre-select its topic. */
const TOPICS = [
  'ERP limitations',
  'Quoting from drawings',
  'Pricing',
  'Business rules',
  'Quality inspection',
  'Production tracking',
  'Fragmented information',
  'Something else',
] as const
type Topic = (typeof TOPICS)[number] | ''

const PRIMARY_CTA = "Let's Explore What's Possible"
const CTA_SUPPORT = 'A conversation about your business, your challenges and your options.'

/* ------------------------------------------------------------------ */
/* 1. Top specification bar                                            */
/* ------------------------------------------------------------------ */

const YEAR = new Date().getFullYear()

const NAV = [
  { label: 'Challenges', href: '#challenges' },
  { label: 'Drawing to Quote', href: '#drawing-to-quote' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Architecture', href: '#architecture' },
]

function SpecBar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-6 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="DxMIP home">
          <LogoMark />
          <span className="display text-xl leading-none tracking-[-0.02em]">DxMIP</span>
        </a>

        <p className="hidden items-center gap-2 border border-hairline bg-sheet px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-ink-2 xl:flex">
          <span aria-hidden className="h-1.5 w-1.5 bg-blueprint" />
          [ERP-ADJACENT // EXTEND, DON'T REPLACE]
        </p>

        <nav aria-label="Primary" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-2 underline-offset-[6px] transition-colors hover:text-blueprint-text hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href="#explore" className="ml-auto h-10 min-h-10 whitespace-nowrap px-4 max-sm:hidden md:ml-0">
          Let's Explore
        </ButtonLink>

        <button
          type="button"
          className="ml-auto inline-flex h-10 w-10 items-center justify-center border border-ink bg-sheet sm:ml-0 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-hairline bg-paper md:hidden">
          <ul className="mx-auto max-w-[1280px] divide-y divide-hairline px-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 font-mono text-sm uppercase tracking-[0.06em]"
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-blueprint" aria-hidden />
                </a>
              </li>
            ))}
            <li className="py-4">
              <ButtonLink href="#explore" className="w-full" onClick={() => setOpen(false)}>
                Let's Explore
              </ButtonLink>
              <p className="mt-4 text-sm text-ink-3">{CTA_SUPPORT}</p>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Hero + interactive architecture schematic                        */
/* ------------------------------------------------------------------ */
/*
 * Every node and path in this drawing traces to the DxMIP application
 * repository. See docs/ARCHITECTURE-EVIDENCE.md before changing content.
 */

type ViewKey = 'quote' | 'floor' | 'rules'
type PathKey =
  | 'drawings'
  | 'prices'
  | 'floor'
  | 'review'
  | 'busL'
  | 'busR'
  | 'price'
  | 'rules'
  | 'ops'
  | 'priceQuote'
  | 'rulesQuote'
  | 'quoteApprove'
  | 'opsApprove'
type NodeKey = 'drawings' | 'prices' | 'floor' | 'review' | 'price' | 'rules' | 'ops' | 'quote' | 'approve'

const PATHS: Record<PathKey, string> = {
  drawings: 'M120 136 V180 H260 V222',
  prices: 'M300 136 V222',
  floor: 'M480 136 V180 H340 V222',
  review: 'M300 294 V398',
  busL: 'M300 398 H120',
  busR: 'M300 398 H480',
  price: 'M120 398 V418',
  rules: 'M300 398 V418',
  ops: 'M480 398 V418',
  priceQuote: 'M120 470 V512',
  rulesQuote: 'M300 470 V512',
  quoteApprove: 'M380 540 H400',
  opsApprove: 'M480 470 V512',
}

const VIEWS: Record<
  ViewKey,
  {
    label: string
    paths: PathKey[]
    reverse: PathKey[]
    nodes: NodeKey[]
    route: string
    note: string
  }
> = {
  quote: {
    label: 'Drawing to Quote',
    paths: ['drawings', 'prices', 'review', 'busL', 'price', 'rules', 'priceQuote', 'rulesQuote', 'quoteApprove'],
    reverse: [],
    nodes: ['drawings', 'prices', 'review', 'price', 'rules', 'quote', 'approve'],
    route: 'PDF -> PARTS REVIEW -> PRICE ENGINE + RULES ENGINE -> QUOTE ENGINE -> APPROVAL',
    note: 'An AI model reads the drawing and an estimator confirms every part. Then the Price Engine prices each line from your catalogue, rate tables and pricing set, while the Rules Engine applies your published rules to the quote. Both are deterministic and pinned to exact versions, so the Quote Engine builds the quote from reliable, repeatable numbers. A person approves the revision.',
  },
  floor: {
    label: 'Shop Floor',
    paths: ['floor', 'review', 'busR', 'ops', 'opsApprove'],
    reverse: [],
    nodes: ['floor', 'review', 'ops', 'approve'],
    route: 'QR SCAN · PHOTO -> CONFIRM -> PRODUCTION · QUALITY -> APPROVAL · AUDIT',
    note: 'Operators scan a printed QR label on a phone and confirm each start and completion. Inspection photos produce findings against your criteria, and a manager records the final decision. Every step lands in the audit trail.',
  },
  rules: {
    label: 'Shared Rules',
    paths: ['rules', 'busR', 'ops', 'rulesQuote', 'quoteApprove', 'opsApprove'],
    reverse: ['rules'],
    nodes: ['rules', 'quote', 'ops', 'approve'],
    route: 'RULES ENGINE -> QUOTES · INSPECTION CRITERIA · APPROVAL WORKFLOWS',
    note: 'Rules are drafted, tested against sample facts and published by an approver as immutable versions. Quotes record the exact rule version applied. Inspection criteria and approval workflows use the same evaluator.',
  },
}

function SchematicNode({
  x,
  y,
  w,
  h,
  title,
  sub,
  active,
  dashed = false,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  active: boolean
  dashed?: boolean
}) {
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w}
        height={h}
        fill={active ? '#E0F2FE' : '#FFFFFF'}
        stroke={active ? '#0284C7' : '#94A3B8'}
        strokeWidth={active ? 1.5 : 1}
        strokeDasharray={dashed ? '4 3' : undefined}
        style={{ transition: 'fill 300ms cubic-bezier(0.16,1,0.3,1), stroke 300ms cubic-bezier(0.16,1,0.3,1)' }}
      />
      <text
        x={x + 12}
        y={y + (sub ? 24 : h / 2 + 4)}
        fontFamily="'Archivo Variable', sans-serif"
        fontWeight={700}
        fontSize={13}
        fill="#0F172A"
      >
        {title}
      </text>
      {sub ? (
        <text x={x + 12} y={y + 42} fontFamily="'JetBrains Mono Variable', monospace" fontSize={10} fill="#475569">
          {sub}
        </text>
      ) : null}
    </g>
  )
}

function FrameLabel({ x, y, children }: { x: number; y: number; children: string }) {
  const width = children.length * 6.6 + 16
  return (
    <g>
      <rect x={x} y={y - 9} width={width} height={18} fill="#0F172A" />
      <text
        x={x + 8}
        y={y + 4}
        fontFamily="'JetBrains Mono Variable', monospace"
        fontSize={10.5}
        fontWeight={600}
        letterSpacing="0.06em"
        fill="#F8FAFC"
      >
        {children}
      </text>
    </g>
  )
}

function Schematic() {
  const [view, setView] = useState<ViewKey>('quote')
  const tabsId = useId()
  const active = VIEWS[view]
  const isLive = (p: PathKey) => active.paths.includes(p)
  const isNode = (n: NodeKey) => active.nodes.includes(n)
  const keys = Object.keys(VIEWS) as ViewKey[]

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length
    setView(keys[next])
    document.getElementById(`${tabsId}-tab-${keys[next]}`)?.focus()
  }

  return (
    <figure className="relative border border-ink bg-sheet" aria-labelledby={`${tabsId}-caption`}>
      <Crosshairs />
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-blueprint-text">
          // 01_ARCHITECTURE
        </p>
        <p className="font-mono text-[11px] text-ink-3">DWG DX-001 · REV E</p>
      </div>

      <div role="tablist" aria-label="Architecture view" className="grid grid-cols-3 border-b border-hairline">
        {keys.map((k, i) => {
          const selected = k === view
          return (
            <button
              key={k}
              id={`${tabsId}-tab-${k}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${tabsId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setView(k)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-11 border-r border-hairline px-2 font-mono text-[11px] font-semibold uppercase tracking-[0.05em] transition-colors duration-150 last:border-r-0 sm:text-xs ${
                selected
                  ? 'bg-blueprint-tint text-ink shadow-[inset_0_-2px_0_var(--color-blueprint)]'
                  : 'text-ink-3 hover:bg-paper hover:text-ink'
              }`}
            >
              {VIEWS[k].label}
            </button>
          )
        })}
      </div>

      <div
        id={`${tabsId}-panel`}
        role="tabpanel"
        aria-labelledby={`${tabsId}-tab-${view}`}
        className="blueprint-grid overflow-x-auto"
      >
        <svg
          viewBox="0 0 600 600"
          className="block h-auto w-full min-w-[480px]"
          role="img"
          aria-label={`DxMIP architecture, ${active.label}: ${active.route}`}
        >
          {/* Inputs frame */}
          <rect x="20.5" y="40.5" width="559" height="112" fill="none" stroke="#0F172A" strokeWidth="1" />
          <FrameLabel x={20} y={40}>
            WHAT COMES IN
          </FrameLabel>
          <SchematicNode x={40} y={80} w={160} h={56} title="Drawings" sub="PDF · RFQ" active={isNode('drawings')} />
          <SchematicNode
            x={220}
            y={80}
            w={160}
            h={56}
            title="Price Lists"
            sub="CSV · RATE TABLES"
            active={isNode('prices')}
          />
          <SchematicNode
            x={400}
            y={80}
            w={160}
            h={56}
            title="Shop Floor"
            sub="QR SCANS · PHOTOS"
            active={isNode('floor')}
          />

          {/* Capture & review */}
          <SchematicNode
            x={180}
            y={222}
            w={240}
            h={72}
            title="CAPTURE & REVIEW"
            sub="AI-ASSISTED · PERSON CONFIRMS"
            active={isNode('review')}
          />
          {/* dimension line */}
          <g stroke="#475569" strokeWidth="1">
            <line x1="440" y1="222.5" x2="470" y2="222.5" />
            <line x1="440" y1="294.5" x2="470" y2="294.5" />
            <line x1="462.5" y1="222" x2="462.5" y2="294" />
          </g>
          <text x="472" y="256" fontFamily="'JetBrains Mono Variable', monospace" fontSize="10" fill="#475569">
            NOTHING COMMITS
          </text>
          <text x="472" y="270" fontFamily="'JetBrains Mono Variable', monospace" fontSize="10" fill="#475569">
            UNCONFIRMED
          </text>

          {/* Hub frame */}
          <rect x="20.5" y="350.5" width="559" height="239" fill="none" stroke="#0F172A" strokeWidth="1" />
          <FrameLabel x={20} y={350}>
            DxMIP HUB & MODULES
          </FrameLabel>
          <text x="40" y="388" fontFamily="'JetBrains Mono Variable', monospace" fontSize="9.5" fill="#475569">
            EVENTBUS · OUTBOX
          </text>
          <SchematicNode
            x={40}
            y={418}
            w={160}
            h={52}
            title="Price Engine"
            sub="CATALOGUE · RATES · SETS"
            active={isNode('price')}
          />
          <SchematicNode
            x={220}
            y={418}
            w={160}
            h={52}
            title="Rules Engine"
            sub="VERSIONED · APPROVED"
            active={isNode('rules')}
          />
          <SchematicNode
            x={400}
            y={418}
            w={160}
            h={52}
            title="Quality · Production"
            sub="INSPECTION · TRACKING"
            active={isNode('ops')}
          />
          {/* Price + Rules feed the Quote Engine together: dimension bracket */}
          <g stroke="#475569" strokeWidth="1">
            <line x1="120" y1="491.5" x2="300" y2="491.5" />
            <line x1="126" y1="488" x2="126" y2="495" />
            <line x1="294" y1="488" x2="294" y2="495" />
          </g>
          <rect x="150" y="482" width="120" height="19" fill="#0F172A" />
          <text x="210" y="495.5" textAnchor="middle" fontFamily="'JetBrains Mono Variable', monospace" fontSize="10" fontWeight={600} letterSpacing="0.06em" fill="#F8FAFC">
            DETERMINISTIC
          </text>
          <SchematicNode
            x={40}
            y={512}
            w={340}
            h={56}
            title="Quote Engine"
            sub="PRICED LINES + RULE OUTCOMES -> QUOTE"
            active={isNode('quote')}
          />
          <SchematicNode
            x={400}
            y={512}
            w={160}
            h={56}
            title="Approvals"
            sub="AUDIT TRAIL"
            active={isNode('approve')}
          />

          {/* Paths */}
          {(Object.keys(PATHS) as PathKey[]).map((k) => (
            <path
              key={k}
              id={`${tabsId}-p-${k}`}
              d={PATHS[k]}
              fill="none"
              strokeWidth={isLive(k) ? 2 : 1.25}
              className={isLive(k) ? `path-live ${active.reverse.includes(k) ? 'path-reverse' : ''}` : 'path-idle'}
            />
          ))}

          {/* Junction nodes */}
          {[
            [300, 398],
            [120, 398],
            [480, 398],
          ].map(([cx, cy]) => (
            <rect key={`${cx}-${cy}`} x={cx - 3} y={cy - 3} width="6" height="6" fill="#0F172A" />
          ))}

          {/* Packets: amber markers travelling along live paths */}
          <g key={view}>
            {active.paths.map((k, i) => {
              const reverse = active.reverse.includes(k)
              return (
                <rect
                  key={k}
                  className="packet"
                  x="-3"
                  y="-3"
                  width="6"
                  height="6"
                  fill="#F59E0B"
                  stroke="#0F172A"
                  strokeWidth="1"
                  visibility="hidden"
                >
                  <set attributeName="visibility" to="visible" begin={`${(i * 0.23).toFixed(2)}s`} />
                  <animateMotion
                    dur="1.8s"
                    begin={`${(i * 0.23).toFixed(2)}s`}
                    repeatCount="indefinite"
                    keyPoints={reverse ? '1;0' : '0;1'}
                    keyTimes="0;1"
                    calcMode="linear"
                  >
                    <mpath href={`#${tabsId}-p-${k}`} />
                  </animateMotion>
                </rect>
              )
            })}
          </g>
        </svg>
      </div>

      <p aria-hidden className="border-t border-hairline px-4 py-1.5 font-mono text-[10px] tracking-[0.06em] text-ink-3 sm:hidden">
        {'<- SCROLL DRAWING ->'}
      </p>
      <figcaption
        id={`${tabsId}-caption`}
        className="grid gap-2 border-t border-hairline px-4 py-3.5"
        aria-live="polite"
      >
        <p className="font-mono text-[11px] font-semibold tracking-[0.04em] text-ink">
          <span className="text-blueprint-text">PATH:</span> {active.route}
        </p>
        <p className="text-sm leading-relaxed text-ink-3">{active.note}</p>
      </figcaption>
    </figure>
  )
}

const HERO_FACTS = [
  { label: 'In', value: 'Drawing PDF' },
  { label: 'Out', value: 'Approved proposal' },
  { label: 'Trail', value: 'Every decision' },
]

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="blueprint-grid border-b border-hairline">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="flex flex-col lg:col-span-6 lg:pt-2">
          <p className="inline-flex w-fit items-center gap-2 border border-ink bg-sheet px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
            <span aria-hidden className="h-1.5 w-1.5 bg-blueprint" />
            ERP-adjacent capability augmentation
          </p>
          <h1 id="hero-title" className="display mt-6 max-w-[14ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98]">
            Extend. Don't Replace.
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-2">
            DxMIP runs alongside your ERP and handles the work it was never built for: turning customer drawings into
            priced, approved quotes, applying your own pricing rules, recording quality inspections and tracking orders
            across the shop floor.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#explore">{PRIMARY_CTA}</ButtonLink>
            <ButtonLink href="#drawing-to-quote" variant="secondary">
              See drawing to quote
            </ButtonLink>
          </div>
          <p className="mt-3 text-sm text-ink-3">{CTA_SUPPORT}</p>

          <dl className="mt-12 grid grid-cols-3 gap-px border border-hairline bg-hairline">
            {HERO_FACTS.map((k) => (
              <div key={k.label} className="bg-sheet px-4 py-4">
                <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink-3">
                  {k.label}
                </dt>
                <dd className="mt-2 text-[17px] font-bold leading-tight text-ink" style={{ fontVariationSettings: "'wdth' 108" }}>
                  {k.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="architecture" className="min-w-0 scroll-mt-20 lg:col-span-6">
          <Schematic />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. What's built                                                     */
/* ------------------------------------------------------------------ */

const BUILT = [
  { name: 'Drawing to quote', kind: 'QUOTING' },
  { name: 'Price lists & pricing sets', kind: 'PRICING' },
  { name: 'Rule sets', kind: 'RULES' },
  { name: 'Quality inspection', kind: 'QUALITY' },
  { name: 'QR production tracking', kind: 'PRODUCTION' },
  { name: 'Audit trail', kind: 'PLATFORM' },
]

function BuiltStrip() {
  return (
    <section aria-label="What DxMIP does today" className="border-b border-hairline bg-sheet">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid border-x border-hairline lg:grid-cols-[220px_1fr]">
          <div className="flex items-center border-b border-hairline px-4 py-4 lg:border-r lg:border-b-0">
            <p className="font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink-2">
              In the platform
              <br />
              <span className="text-blueprint-text">working software, not slides</span>
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-px bg-hairline sm:grid-cols-3 lg:grid-cols-6">
            {BUILT.map((p) => (
              <li
                key={p.name}
                className="flex flex-col justify-center gap-1 bg-sheet px-4 py-5 transition-colors hover:bg-blueprint-tint"
              >
                <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-ink-3">{p.kind}</span>
                <span
                  className="font-sans text-[15px] font-bold leading-snug tracking-[-0.01em] text-ink"
                  style={{ fontVariationSettings: "'wdth' 108" }}
                >
                  {p.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Business challenges: engagement questions                        */
/* ------------------------------------------------------------------ */

const CHALLENGES: { topic: Exclude<Topic, ''>; label: string; question: string }[] = [
  {
    topic: 'ERP limitations',
    label: 'ERP limitations',
    question:
      'Do you need more from your existing ERP without the expense of replacing or extensively customizing it?',
  },
  {
    topic: 'Quoting from drawings',
    label: 'Quoting',
    question: 'Is responding to quote requests a pain point for your business?',
  },
  {
    topic: 'Pricing',
    label: 'Pricing',
    question:
      'Are your pricing decisions dependent on complex spreadsheets, manual calculations and individual expertise?',
  },
  {
    topic: 'Business rules',
    label: 'Business rules',
    question: 'Is critical business logic buried in spreadsheets, documentation or the heads of key employees?',
  },
  {
    topic: 'Quality inspection',
    label: 'Quality',
    question: 'How easily can you identify recurring quality issues and consistently apply corrective actions?',
  },
  {
    topic: 'Production tracking',
    label: 'Production',
    question: 'Can you see where each order is on the shop floor without walking out to check?',
  },
  {
    topic: 'Fragmented information',
    label: 'Fragmented information',
    question:
      'How much time does your team spend gathering information from disconnected systems before making business decisions?',
  },
  {
    topic: 'Something else',
    label: 'Everything else',
    question:
      'What business processes are you managing outside your ERP because your existing systems cannot adequately support them?',
  },
]

function Challenges({ onPick }: { onPick: (t: Topic) => void }) {
  return (
    <section id="challenges" aria-labelledby="challenges-title" className="border-b border-hairline">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead
          id="challenges-title"
          tag="// 02_CHALLENGES"
          title="Your business shouldn't be limited by your software."
          lede="If one of these questions sounds familiar, it's worth a conversation."
        />
        <ul className="relative mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-4">
          <Crosshairs />
          {CHALLENGES.map(({ topic, label, question }, i) => (
            <li
              key={topic}
              className="group relative flex flex-col bg-paper p-6 transition-colors duration-200 hover:bg-sheet"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-blueprint-text">
                  Q_{String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink-3">
                  {label}
                </span>
              </div>
              <h3
                className="mt-6 text-[17px] font-bold leading-snug tracking-[-0.01em] text-ink"
                style={{ fontVariationSettings: "'wdth' 106" }}
              >
                {question}
              </h3>
              <p className="mt-auto pt-8">
                <a
                  href="#explore"
                  onClick={() => onPick(topic)}
                  className="inline-flex items-center gap-2 border-t border-dashed border-hairline pt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-blueprint-text underline-offset-4 hover:underline"
                >
                  Let's talk about this
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. Drawing to quote: the flagship workflow, step by step            */
/* ------------------------------------------------------------------ */

const QUOTE_STEPS = [
  {
    step: '01',
    who: 'ESTIMATOR',
    title: 'Upload the drawing',
    body: 'Submit the customer’s PDF with the quote context: customer, market, segment and pricing set.',
  },
  {
    step: '02',
    who: 'AI MODEL',
    title: 'Read it into a parts list',
    body: 'A versioned interpretation profile (cabinet drawings today) turns the drawing into parts with drawing references and catalogue suggestions. Conflicts, unstated specifications, customer questions and exclusions are flagged for review.',
  },
  {
    step: '03',
    who: 'ESTIMATOR',
    title: 'Check every part',
    body: 'Review beside the source PDF: correct quantities, convert units, replace wrong catalogue matches, add missing parts and confirm each line. Then attest the list is complete.',
  },
  {
    step: '04',
    who: 'PRICE + RULES ENGINES',
    title: 'Price it your way',
    body: 'Lines are priced from your catalogue, rate tables and pricing set, including margin, coefficients, rounding, minimum charge and VAT. Your published discount rules apply, and the breakdown names the rule version used.',
  },
  {
    step: '05',
    who: 'APPROVER',
    title: 'Approve the revision',
    body: 'Approval is blocked while prices are missing, the review is unattested or the customer is unnamed. The approver records a rationale against that exact revision.',
  },
  {
    step: '06',
    who: 'CUSTOMER',
    title: 'Send the proposal',
    body: 'Download the customer-facing proposal for the approved revision, ready to print or save as PDF.',
  },
]

function DrawingToQuote() {
  return (
    <section
      id="drawing-to-quote"
      aria-labelledby="dtq-title"
      className="blueprint-grid scroll-mt-16 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead
          id="dtq-title"
          tag="// 03_DRAWING_TO_QUOTE"
          title="From customer drawing to approved proposal."
          lede="The quoting workflow in DxMIP today. AI does the reading; your estimators and approvers make every decision that counts."
        />
        <ol className="relative mt-12 grid gap-px border border-ink bg-hairline md:grid-cols-2 lg:grid-cols-3">
          <Crosshairs />
          {QUOTE_STEPS.map((s) => (
            <li key={s.step} className="flex flex-col bg-sheet p-6 lg:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-hairline pb-3">
                <span className="figure text-[28px] font-semibold leading-none text-blueprint-text">{s.step}</span>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-3">
                  {s.who}
                </span>
              </div>
              <h3
                className="mt-5 text-lg font-bold leading-tight tracking-[-0.01em] text-ink"
                style={{ fontVariationSettings: "'wdth' 110" }}
              >
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-3">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid gap-6 border-t border-hairline pt-6 text-[15px] leading-relaxed text-ink-2 md:grid-cols-2">
          <p>
            Totals stay marked provisional until the parts list is attested. If a drawing can't be read, the estimator
            enters the parts manually from the same PDF and carries on.
          </p>
          <p>
            Every quote keeps its revision history. Saved revisions keep the prices they were calculated with, and a
            price-list import only reaches a saved quote when the estimator chooses to refresh it.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 6. Capabilities                                                     */
/* ------------------------------------------------------------------ */

const CAPABILITIES = [
  {
    id: 'CAP_01',
    icon: FileText,
    title: 'Quote Engine',
    body: 'Drawing intake, AI-assisted parts lists, estimator review, quote revisions, approvals and customer proposals in one workflow.',
    spec: 'QUOTE ENGINE ⊃ PRICE ENGINE + RULES ENGINE',
  },
  {
    id: 'CAP_02',
    icon: Calculator,
    title: 'Price Engine',
    body: 'A versioned catalogue, rate tables and pricing sets replace the pricing spreadsheet. Import a price list as CSV: every row is validated and previewed before anything changes.',
    spec: 'CATALOGUE · RATE TABLES · PRICING SETS',
  },
  {
    id: 'CAP_04',
    icon: ClipboardCheck,
    title: 'Quality Inspection',
    body: 'Capture inspection photos, record findings against your inspection criteria and thresholds, get a GO, review or NO-GO recommendation, and have a manager record the final disposition.',
    spec: 'PHOTO -> FINDINGS -> RECOMMENDATION -> DECISION',
  },
  {
    id: 'CAP_05',
    icon: QrCode,
    title: 'Production Tracking',
    body: 'Create orders with ordered operations and print QR labels. Operators scan on a phone and confirm each start and completion, and the office sees status and history update.',
    spec: 'LABEL -> SCAN -> CONFIRM -> STATUS',
  },
]

const RULE_APPLICATIONS = [
  'Quote discounts by market and customer segment',
  'Inspection criteria and thresholds',
  'Decision steps in approval workflows',
]

const CONTROLS = [
  { title: 'People confirm', body: 'AI suggestions and scans never change a quote or an order on their own.' },
  { title: 'Everything versioned', body: 'Rules, prices, pricing sets and quotes keep their full revision history.' },
  { title: 'Full audit trail', body: 'Each change records who made it, when, and the request it belongs to.' },
  { title: 'Single sign-on and roles', body: 'Permissions are checked on the server for every action.' },
  { title: 'Tenant isolation', body: 'Each company’s data is separated down to the database row.' },
  { title: 'Modules per tenant', body: 'Switch each module on for the businesses that need it.' },
]

function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="border-b border-hairline">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead
          id="capabilities-title"
          tag="// 04_CAPABILITIES"
          title="More capability, built around your rules."
          lede="What the platform does today. The Rules Engine is the thread that runs through it."
        />
        <ul className="relative mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
          <Crosshairs />
          {CAPABILITIES.slice(0, 2).map((c) => (
            <CapabilityCard key={c.id} {...c} />
          ))}

          {/* Rules Engine: the strategic differentiator, given a double-height cell. */}
          <li className="relative flex flex-col bg-sheet p-6 shadow-[inset_0_0_0_1px_var(--color-ink)] md:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-blueprint-text">CAP_03</span>
              <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-ink">
                <span aria-hidden className="h-1.5 w-1.5 bg-blueprint" />
                KEY DIFFERENTIATOR
              </span>
            </div>
            <Scale className="mt-6 h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden />
            <h3
              className="mt-4 text-2xl font-bold leading-tight tracking-[-0.01em] text-ink"
              style={{ fontVariationSettings: "'wdth' 110" }}
            >
              Rules Engine
            </h3>
            <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-ink-3">
              Your business logic, out of spreadsheets and people's heads. Draft a rule in the browser, test it against
              sample facts, and publish it once an approver signs it off. Published versions never change, so every
              decision can be traced to the rule that made it.
            </p>
            <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-ink-3">
              It supports the Quote Engine, but it isn't limited to quoting.
            </p>
            <p className="mt-8 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-2">
              Where your rules apply
            </p>
            <ul className="mt-3 border-t border-hairline">
              {RULE_APPLICATIONS.map((r) => (
                <li
                  key={r}
                  className="flex items-center gap-2.5 border-b border-dashed border-hairline py-2.5 text-[15px] text-ink"
                >
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-blueprint" />
                  {r}
                </li>
              ))}
            </ul>
          </li>

          {CAPABILITIES.slice(2).map((c) => (
            <CapabilityCard key={c.id} {...c} />
          ))}

          {/* Platform controls, full width. */}
          <li className="relative bg-paper p-6 md:col-span-2 lg:col-span-3 lg:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-blueprint-text">CAP_06</span>
              <ShieldCheck className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden />
            </div>
            <h3
              className="mt-6 text-lg font-bold leading-tight tracking-[-0.01em] text-ink"
              style={{ fontVariationSettings: "'wdth' 110" }}
            >
              Built-in controls
            </h3>
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {CONTROLS.map((c) => (
                <div key={c.title} className="border-t border-dashed border-hairline pt-3">
                  <dt className="text-[15px] font-semibold text-ink">{c.title}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-ink-3">{c.body}</dd>
                </div>
              ))}
            </dl>
          </li>
        </ul>

        <div className="relative mt-8 grid items-center gap-6 border border-ink bg-sheet p-6 sm:p-8 lg:grid-cols-12">
          <Crosshairs />
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-blueprint-text">
              Something else outside your ERP?
            </p>
            <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">
              If your team runs a process on spreadsheets because your systems can't support it, tell us about it.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href="#explore" variant="secondary">
              Tell us about yours
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function CapabilityCard({ id, icon: Icon, title, body, spec }: (typeof CAPABILITIES)[number]) {
  return (
    <li className="group relative flex flex-col bg-paper p-6 transition-colors duration-200 hover:bg-sheet lg:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-blueprint-text">{id}</span>
        <Icon className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden />
      </div>
      <h3
        className="mt-8 text-lg font-bold leading-tight tracking-[-0.01em] text-ink"
        style={{ fontVariationSettings: "'wdth' 110" }}
      >
        {title}
      </h3>
      <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-ink-3">{body}</p>
      <p className="mt-auto pt-8">
        <code className="block overflow-x-auto whitespace-nowrap border-t border-dashed border-hairline pt-3 font-mono text-[11px] text-ink-2">
          {spec}
        </code>
      </p>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* 7. Blueprint footer: start a conversation                           */
/* ------------------------------------------------------------------ */

type FormState = { name: string; email: string; company: string; role: string; message: string }
const EMPTY: FormState = { name: '', email: '', company: '', role: '', message: '' }

const ROLES = [
  'CEO, owner or managing director',
  'Operations or manufacturing leadership',
  'Plant management',
  'Production or capacity planning',
  'Commercial, sales or estimating',
  'Quality',
  'Supply chain',
  'IT, digital or transformation',
  'Other',
]

function Field({
  label,
  error,
  children,
  htmlFor,
}: {
  label: string
  error?: string
  children: ReactNode
  htmlFor: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-tint"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="font-mono text-[11px] text-amber">
          ! {error}
        </p>
      ) : null}
    </div>
  )
}

const inputCls =
  'min-h-11 w-full border bg-ink px-3 text-[15px] text-paper placeholder:text-slate-500 transition-colors focus:border-blueprint focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blueprint'

function SelectChevron() {
  return (
    <ChevronDown
      aria-hidden
      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-tint"
    />
  )
}

function ExploreFooter({ topic, onTopic }: { topic: Topic; onTopic: (t: Topic) => void }) {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState<string | null>(null)
  const id = useId()

  const set = (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid work email, e.g. name@company.com.'
    if (!form.company.trim()) next.company = 'Enter your company.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(form.email)
      setForm(EMPTY)
      onTopic('')
    }
  }

  const border = (k: keyof FormState) => (errors[k] ? 'border-amber' : 'border-ink-2')

  return (
    <footer id="explore" aria-labelledby="explore-title" className="blueprint-grid-dark scroll-mt-16 text-paper">
      <div className="mx-auto max-w-[1280px] px-4 pt-20 pb-10 sm:px-6 lg:pt-24">
        <SectionHead id="explore-title" dark tag="// 05_EXPLORE" title={PRIMARY_CTA} lede={CTA_SUPPORT} />

        <div className="relative mt-12 grid border border-ink-2 bg-ink lg:grid-cols-12">
          <Crosshairs light />
          <div className="border-b border-ink-2 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-tint">
              <MessagesSquare className="h-3.5 w-3.5" aria-hidden />
              What we'll talk about
            </p>
            <ol className="mt-5 space-y-4">
              {[
                ['01', 'Your business and how it runs today'],
                ['02', 'Where your current systems fall short'],
                ['03', 'Your options, with and without DxMIP'],
                ['04', 'Whether a next step makes sense'],
              ].map(([n, label]) => (
                <li
                  key={n}
                  className="grid grid-cols-[40px_1fr] items-baseline gap-2 border-b border-dashed border-ink-2 pb-3 last:border-b-0"
                >
                  <span className="figure text-xs text-amber">{n}</span>
                  <span className="text-[15px] text-paper">{label}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-slate-tint">
              No preparation needed, and no obligation. Just a conversation.
            </p>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-8">
            {sent ? (
              <div
                role="status"
                className="flex h-full flex-col justify-center gap-4 border border-dashed border-blueprint p-8"
              >
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-amber">[MESSAGE_RECEIVED]</p>
                <p className="display max-w-[24ch] text-2xl leading-tight text-paper">
                  Thank you. We'll reply to {sent} to arrange a conversation.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(null)}
                  className="w-fit font-mono text-xs uppercase tracking-[0.06em] text-slate-tint underline underline-offset-4 hover:text-paper"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
                <Field label="Full name" htmlFor={`${id}-name`} error={errors.name}>
                  <input
                    id={`${id}-name`}
                    autoComplete="name"
                    value={form.name}
                    onChange={set('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${id}-name-error` : undefined}
                    className={`${inputCls} ${border('name')}`}
                  />
                </Field>
                <Field label="Work email" htmlFor={`${id}-email`} error={errors.email}>
                  <input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={set('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? `${id}-email-error` : undefined}
                    className={`${inputCls} ${border('email')}`}
                  />
                </Field>
                <Field label="Company" htmlFor={`${id}-company`} error={errors.company}>
                  <input
                    id={`${id}-company`}
                    autoComplete="organization"
                    value={form.company}
                    onChange={set('company')}
                    aria-invalid={!!errors.company}
                    aria-describedby={errors.company ? `${id}-company-error` : undefined}
                    className={`${inputCls} ${border('company')}`}
                  />
                </Field>
                <Field label="Your role (optional)" htmlFor={`${id}-role`}>
                  <div className="relative">
                    <select
                      id={`${id}-role`}
                      value={form.role}
                      onChange={set('role')}
                      className={`${inputCls} border-ink-2 appearance-none pr-10`}
                    >
                      <option value="">Select</option>
                      {ROLES.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                    <SelectChevron />
                  </div>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="What would you like to explore? (optional)" htmlFor={`${id}-topic`}>
                    <div className="relative">
                      <select
                        id={`${id}-topic`}
                        value={topic}
                        onChange={(e) => onTopic(e.target.value as Topic)}
                        className={`${inputCls} border-ink-2 appearance-none pr-10`}
                      >
                        <option value="">Select</option>
                        {TOPICS.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      <SelectChevron />
                    </div>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Tell us about the challenge (optional)" htmlFor={`${id}-message`}>
                    <textarea
                      id={`${id}-message`}
                      rows={4}
                      value={form.message}
                      onChange={set('message')}
                      className={`${inputCls} border-ink-2 py-2.5 leading-relaxed`}
                    />
                  </Field>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-2 pt-6 sm:col-span-2">
                  <p className="max-w-[40ch] text-xs leading-relaxed text-slate-tint">
                    We use these details only to reply to you.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex min-h-11 items-center gap-2 border border-amber bg-amber px-6 font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-amber-hover active:translate-y-px"
                  >
                    Let's Explore
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-ink-2 pt-6 font-mono text-[11px] text-slate-tint md:grid-cols-12">
          <div className="flex items-center gap-2.5 md:col-span-4">
            <LogoMark className="h-6 w-6" />
            <span className="display font-sans text-base text-paper">DxMIP</span>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 md:col-span-5">
            <dt>DOC</dt>
            <dd className="text-paper">DXMIP-LP-003</dd>
            <dt>POSITION</dt>
            <dd className="text-paper">ERP-ADJACENT</dd>
            <dt>PRINCIPLE</dt>
            <dd className="text-paper">EXTEND, DON'T REPLACE</dd>
          </dl>
          <p className="flex items-end md:col-span-3 md:justify-end">© {YEAR} DxMIP</p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */

export default function App() {
  const [topic, setTopic] = useState<Topic>('')
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-amber focus:px-4 focus:py-2 focus:font-mono focus:text-sm"
      >
        Skip to content
      </a>
      <SpecBar />
      <main id="main">
        <Hero />
        <BuiltStrip />
        <Challenges onPick={setTopic} />
        <DrawingToQuote />
        <Capabilities />
      </main>
      <ExploreFooter topic={topic} onTopic={setTopic} />
    </>
  )
}
