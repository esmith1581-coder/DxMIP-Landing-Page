import {
  useId,
  useMemo,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  ArrowRight,
  Boxes,
  ChevronDown,
  BrainCircuit,
  Check,
  FileCode2,
  Gauge,
  Menu,
  Network,
  RefreshCcw,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react'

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
}

function ButtonLink({ href, children, variant = 'primary', className = '', icon }: ButtonProps) {
  const base =
    'group inline-flex min-h-11 items-center justify-center gap-2 border px-5 font-mono text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors duration-150 ease-out active:translate-y-px'
  const styles = {
    primary: 'border-ink bg-amber text-ink hover:bg-amber-hover',
    secondary: 'border-ink bg-sheet text-ink hover:bg-blueprint-tint',
    'ghost-dark': 'border-slate-tint/60 bg-transparent text-paper hover:border-paper hover:bg-white/5',
  }[variant]
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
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

/* ------------------------------------------------------------------ */
/* 1. Top specification bar                                            */
/* ------------------------------------------------------------------ */

const YEAR = new Date().getFullYear()

const NAV = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'ROI Model', href: '#telemetry' },
  { label: 'Deployment', href: '#deployment' },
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

        <p className="hidden items-center gap-2 border border-hairline bg-sheet px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-ink-2 lg:flex">
          <span aria-hidden className="status-dot h-1.5 w-1.5 bg-amber" />
          [SYS_STATUS: OPERATIONAL // 99.99% UPTIME]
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

        <ButtonLink href="#request" className="ml-auto hidden h-10 min-h-10 px-4 sm:inline-flex md:ml-0">
          REQUEST_DEMO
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
              <ButtonLink href="#request" className="w-full">
                REQUEST_DEMO
              </ButtonLink>
              <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-ink-2">
                <span aria-hidden className="status-dot h-1.5 w-1.5 bg-amber" />
                [SYS_STATUS: OPERATIONAL // 99.99% UPTIME]
              </p>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Hero + interactive CAD schematic                                 */
/* ------------------------------------------------------------------ */

type ViewKey = 'telemetry' | 'twin' | 'erp'
type PathKey = 'plc' | 'cnc' | 'iot' | 'gw' | 'busL' | 'busR' | 'twin' | 'ai' | 'api' | 'erp'
type NodeKey = 'plc' | 'cnc' | 'iot' | 'gw' | 'twin' | 'ai' | 'api' | 'erp'

const PATHS: Record<PathKey, string> = {
  plc: 'M120 136 V180 H260 V222',
  cnc: 'M300 136 V222',
  iot: 'M480 136 V180 H340 V222',
  gw: 'M300 294 V398',
  busL: 'M300 398 H120',
  busR: 'M300 398 H480',
  twin: 'M120 398 V428',
  ai: 'M300 398 V428',
  api: 'M480 398 V428',
  erp: 'M480 484 V560',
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
  telemetry: {
    label: 'Telemetry View',
    paths: ['plc', 'cnc', 'iot', 'gw', 'busL', 'busR', 'ai', 'api'],
    reverse: [],
    nodes: ['plc', 'cnc', 'iot', 'gw', 'ai', 'api'],
    route: 'PLC · CNC · IOT -> EDGE -> UNS -> AI / API',
    note: 'Every tag on the floor is normalised at the edge and published once to the Unified Namespace, where models and APIs subscribe.',
  },
  twin: {
    label: 'Digital Twin',
    paths: ['plc', 'cnc', 'gw', 'busL', 'twin'],
    reverse: [],
    nodes: ['plc', 'cnc', 'gw', 'twin'],
    route: 'PLC · CNC -> EDGE -> UNS -> TWIN',
    note: 'Machine state and spindle telemetry drive the 3D twin in step with the floor, so the model reflects the line as it runs.',
  },
  erp: {
    label: 'ERP Sync',
    paths: ['plc', 'gw', 'busR', 'api', 'erp'],
    reverse: ['plc', 'gw', 'busR', 'api'],
    nodes: ['plc', 'gw', 'api', 'erp'],
    route: 'SAP S/4HANA <-> API <-> EDGE <-> PLC',
    note: 'Work orders and recipes flow down to the controller; confirmations, counts and scrap flow back up to the ERP.',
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
  const [view, setView] = useState<ViewKey>('telemetry')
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
        <p className="font-mono text-[11px] text-ink-3">DWG DX-001 · REV C</p>
      </div>

      <div role="tablist" aria-label="Schematic view" className="grid grid-cols-3 border-b border-hairline">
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
          aria-label={`Data path schematic, ${active.label}: ${active.route}`}
        >
          {/* Shop floor frame */}
          <rect x="20.5" y="40.5" width="559" height="112" fill="none" stroke="#0F172A" strokeWidth="1" />
          <FrameLabel x={20} y={40}>
            SHOP FLOOR
          </FrameLabel>
          <SchematicNode x={40} y={80} w={160} h={56} title="PLCs" sub="S7 · LOGIX · MODBUS" active={isNode('plc')} />
          <SchematicNode x={220} y={80} w={160} h={56} title="CNC" sub="MTCONNECT · OPC-UA" active={isNode('cnc')} />
          <SchematicNode
            x={400}
            y={80}
            w={160}
            h={56}
            title="IoT Sensors"
            sub="MQTT · VIB · TEMP"
            active={isNode('iot')}
          />

          {/* Edge gateway */}
          <SchematicNode
            x={180}
            y={222}
            w={240}
            h={72}
            title="DxMIP EDGE GATEWAY"
            sub="NORMALISE · BUFFER · < 12 ms"
            active={isNode('gw')}
          />
          {/* dimension line */}
          <g stroke="#475569" strokeWidth="1">
            <line x1="440" y1="222.5" x2="470" y2="222.5" />
            <line x1="440" y1="294.5" x2="470" y2="294.5" />
            <line x1="462.5" y1="222" x2="462.5" y2="294" />
          </g>
          <text x="472" y="262" fontFamily="'JetBrains Mono Variable', monospace" fontSize="10" fill="#475569">
            OT / IT DMZ
          </text>

          {/* Cloud frame */}
          <rect x="20.5" y="350.5" width="559" height="152" fill="none" stroke="#0F172A" strokeWidth="1" />
          <FrameLabel x={20} y={350}>
            CLOUD PaaS ENGINE
          </FrameLabel>
          <text x="40" y="390" fontFamily="'JetBrains Mono Variable', monospace" fontSize="9.5" fill="#475569">
            UNS BUS
          </text>
          <SchematicNode
            x={40}
            y={428}
            w={160}
            h={56}
            title="Digital Twin"
            sub="3D · STATE SYNC"
            active={isNode('twin')}
          />
          <SchematicNode x={220} y={428} w={160} h={56} title="AI / ML" sub="PdM · ANOMALY" active={isNode('ai')} />
          <SchematicNode
            x={400}
            y={428}
            w={160}
            h={56}
            title="APIs"
            sub="REST · GRAPHQL · MQTT"
            active={isNode('api')}
          />

          {/* External ERP */}
          <SchematicNode x={400} y={560} w={160} h={34} title="ERP · SAP S/4HANA" active={isNode('erp')} dashed />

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

          {/* Packets: amber telemetry travelling along live paths */}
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

const KPIS = [
  { value: '< 12', unit: 'ms', label: 'Edge Latency' },
  { value: '40+', unit: '', label: 'Native PLC Drivers' },
  { value: 'ISO 27001', unit: '/ SOC2', label: 'Certified Controls' },
]

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="blueprint-grid border-b border-hairline">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="flex flex-col lg:col-span-6 lg:pt-2" id="architecture">
          <p className="inline-flex w-fit items-center gap-2 border border-ink bg-sheet px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
            <span aria-hidden className="h-1.5 w-1.5 bg-blueprint" />
            INDUSTRY 4.0 CLOUD INFRASTRUCTURE
          </p>
          <h1 id="hero-title" className="display mt-6 max-w-[14ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98]">
            The Operating System for Connected Manufacturing
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-2">
            DxMIP connects every PLC, CNC and sensor on your floor to one cloud data model, then puts digital twins,
            predictive maintenance and live ERP sync on top of it. One platform, from the controller to the boardroom.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#deployment">Deploy Sandbox</ButtonLink>
            <ButtonLink href="#capabilities" variant="secondary" icon={<FileCode2 className="h-4 w-4" aria-hidden />}>
              Read API Specs
            </ButtonLink>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-[1fr_1fr_1.45fr]">
            {KPIS.map((k) => (
              <div key={k.label} className="bg-sheet px-4 py-4">
                <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink-3">
                  {k.label}
                </dt>
                <dd className="figure mt-2 whitespace-nowrap text-[20px] font-semibold leading-none tracking-[-0.02em] text-ink">
                  {k.value}
                  {k.unit ? <span className="ml-1 text-sm font-medium text-blueprint-text">{k.unit}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <Schematic />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Protocol & ERP compatibility                                     */
/* ------------------------------------------------------------------ */

const PROTOCOLS = [
  { name: 'OPC-UA', kind: 'PROTOCOL' },
  { name: 'MQTT', kind: 'PROTOCOL' },
  { name: 'Modbus TCP', kind: 'PROTOCOL' },
  { name: 'Siemens S7', kind: 'PLC' },
  { name: 'Rockwell', kind: 'PLC' },
  { name: 'SAP S/4HANA', kind: 'ERP' },
  { name: 'AWS IoT', kind: 'CLOUD' },
]

function Compatibility() {
  return (
    <section aria-label="Protocol and ERP compatibility" className="border-b border-hairline bg-sheet">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid border-x border-hairline lg:grid-cols-[220px_1fr]">
          <div className="flex items-center border-b border-hairline px-4 py-4 lg:border-r lg:border-b-0">
            <p className="font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink-2">
              Native interfaces
              <br />
              <span className="text-blueprint-text">no middleware required</span>
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-px bg-hairline sm:grid-cols-4 lg:grid-cols-7">
            {PROTOCOLS.map((p) => (
              <li
                key={p.name}
                className="group flex flex-col justify-center gap-1 bg-sheet px-4 py-5 last:col-span-2 lg:last:col-span-1 transition-colors hover:bg-blueprint-tint"
              >
                <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-ink-3">{p.kind}</span>
                <span
                  className="font-sans text-[15px] font-bold tracking-[-0.01em] text-ink"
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
/* 4. Core platform capabilities                                       */
/* ------------------------------------------------------------------ */

const MODULES = [
  {
    id: 'MOD_01',
    icon: Network,
    title: 'Unified Namespace (UNS)',
    body: 'One event-driven hierarchy for every tag, from enterprise to sensor. Producers publish once; every consumer subscribes to the same truth.',
    spec: 'acme/plant-04/line-2/press-07/temp',
  },
  {
    id: 'MOD_02',
    icon: Gauge,
    title: 'Real-Time OEE Telemetry',
    body: 'Availability, performance and quality computed per asset as cycles complete, with every stop reason coded at the source.',
    spec: 'OEE = A × P × Q',
  },
  {
    id: 'MOD_03',
    icon: BrainCircuit,
    title: 'Predictive Maintenance ML',
    body: 'Vibration, current and thermal signatures scored against learned baselines, raising work orders before the failure mode develops.',
    spec: 'SIGNAL -> BASELINE -> ANOMALY -> WORK ORDER',
  },
  {
    id: 'MOD_04',
    icon: Boxes,
    title: '3D Digital Twin Engine',
    body: 'A spatial model of each line bound to live state, for remote walkthroughs, bottleneck tracing and what-if changeovers.',
    spec: 'CAD GEOMETRY + LIVE STATE',
  },
  {
    id: 'MOD_05',
    icon: RefreshCcw,
    title: 'Bi-Directional MES/ERP Connectors',
    body: 'Orders, BOMs and recipes flow down to the floor; counts, confirmations and scrap flow back, reconciled against SAP S/4HANA.',
    spec: 'ERP <-> MES <-> PLC',
  },
  {
    id: 'MOD_06',
    icon: ShieldCheck,
    title: 'Zero-Trust OT/IT Security',
    body: 'Outbound-only edge tunnels, per-device identity and least-privilege write paths keep the control network off the open internet.',
    spec: 'ISO 27001 · SOC2 · OUTBOUND-ONLY',
  },
]

function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="border-b border-hairline">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead
          id="capabilities-title"
          tag="// 02_CAPABILITIES"
          title="Six modules. One data model underneath all of them."
          lede="Each module reads from and writes to the same Unified Namespace, so a stop coded on the floor is the same event in the OEE board, the maintenance model and the ERP."
        />
        <ul className="relative mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
          <Crosshairs />
          {MODULES.map(({ id, icon: Icon, title, body, spec }) => (
            <li
              key={id}
              className="group relative flex flex-col bg-paper p-6 transition-colors duration-200 hover:bg-sheet lg:p-8"
            >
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
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. ROI & throughput calculator                                      */
/* ------------------------------------------------------------------ */

const ASSUMPTIONS = {
  costPerHour: 9500, // USD per line-hour of unplanned downtime
  reduction: 0.32, // share of unplanned downtime avoided
  plannedHours: 576, // planned production hours per line per month (3 shifts × 8 h × 24 days)
  pq: 0.85, // performance × quality factor applied to recovered time
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

function ScaleInput({
  label,
  unit,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string
  unit: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (v: number) => void
}) {
  const id = useId()
  const fill = `${((value - min) / (max - min)) * 100}%`
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-2">
          {label}
        </label>
        <output htmlFor={id} className="figure text-2xl font-semibold text-ink">
          {value}
          <span className="ml-1 text-sm font-medium text-blueprint-text">{unit}</span>
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="scale-range mt-3"
        style={{ '--fill': fill } as CSSProperties}
      />
      <div aria-hidden className="mt-1 flex justify-between font-mono text-[10px] text-ink-3">
        <span>{min}</span>
        <span>{Math.round((min + max) / 2)}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}

function RoiCalculator() {
  const [lines, setLines] = useState(8)
  const [hours, setHours] = useState(24)

  const r = useMemo(() => {
    const { costPerHour, reduction, plannedHours, pq } = ASSUMPTIONS
    const baselineHoursYear = lines * hours * 12
    const recoveredHoursYear = baselineHoursYear * reduction
    const savings = recoveredHoursYear * costPerHour
    const oeeLift = ((hours * reduction) / plannedHours) * pq * 100
    return { baselineHoursYear, recoveredHoursYear, savings, oeeLift }
  }, [lines, hours])

  const remainingPct = (1 - ASSUMPTIONS.reduction) * 100

  return (
    <section id="telemetry" aria-labelledby="telemetry-title" className="blueprint-grid border-b border-hairline">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead
          id="telemetry-title"
          tag="// 03_TELEMETRY"
          title="Price your downtime before you price the platform."
          lede="Set your line count and the unplanned downtime you log each month. The model applies the assumptions listed below; change them with your own figures in the demo."
        />

        <div className="relative mt-12 grid border border-ink bg-sheet lg:grid-cols-12">
          <Crosshairs />
          <div className="flex flex-col gap-10 border-b border-hairline p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <ScaleInput label="Production Lines" unit="lines" value={lines} min={1} max={50} onChange={setLines} />
            <ScaleInput
              label="Downtime Hours / Month"
              unit="h/line"
              value={hours}
              min={2}
              max={120}
              onChange={setHours}
            />

            <div className="mt-auto border-t border-dashed border-hairline pt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-2">
                Model assumptions
              </p>
              <dl className="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 font-mono text-[11px] text-ink-3">
                <dt>Cost of unplanned downtime</dt>
                <dd className="text-right text-ink">{usd.format(ASSUMPTIONS.costPerHour)} / h</dd>
                <dt>Downtime avoided with PdM + OEE</dt>
                <dd className="text-right text-ink">{ASSUMPTIONS.reduction * 100}%</dd>
                <dt>Planned hours per line</dt>
                <dd className="text-right text-ink">{ASSUMPTIONS.plannedHours} h / mo</dd>
                <dt>Performance × quality factor</dt>
                <dd className="text-right text-ink">{ASSUMPTIONS.pq}</dd>
              </dl>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-7" aria-live="polite">
            <div className="grid gap-px bg-hairline sm:grid-cols-2">
              <div className="bg-sheet p-6 sm:p-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-2">
                  Projected annual savings
                </p>
                <p className="figure mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                  {usd.format(r.savings)}
                </p>
                <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-ink-3">
                  <span aria-hidden className="h-1.5 w-1.5 bg-amber" />
                  USD / YEAR · ALL LINES
                </p>
              </div>
              <div className="bg-sheet p-6 sm:p-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-2">OEE lift</p>
                <p className="figure mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                  +{r.oeeLift.toFixed(1)}
                  <span className="ml-1 text-xl text-blueprint-text">pts</span>
                </p>
                <p className="mt-3 font-mono text-[11px] text-ink-3">AVAILABILITY-DRIVEN · PER LINE</p>
              </div>
            </div>

            <div className="flex-1 border-t border-hairline p-6 sm:p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-2">
                Unplanned downtime, hours per year
              </p>
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between font-mono text-[11px] text-ink-3">
                    <span>BASELINE</span>
                    <span className="figure text-ink">{num.format(r.baselineHoursYear)} h</span>
                  </div>
                  <div className="mt-2 h-3 border border-ink bg-[repeating-linear-gradient(135deg,#0F172A_0_1px,transparent_1px_6px)]" />
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[11px] text-ink-3">
                    <span>WITH DxMIP</span>
                    <span className="figure text-ink">{num.format(r.baselineHoursYear - r.recoveredHoursYear)} h</span>
                  </div>
                  <div className="relative mt-2 h-3 border border-dashed border-hairline">
                    <div
                      className="absolute inset-y-[-1px] left-[-1px] border border-blueprint bg-blueprint"
                      style={{ width: `calc(${remainingPct}% + 1px)` }}
                    />
                  </div>
                </div>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-ink-2">
                <span className="figure font-semibold text-ink">
                  {num.format(r.recoveredHoursYear)} production hours
                </span>{' '}
                returned to the schedule each year across {lines} {lines === 1 ? 'line' : 'lines'}.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline bg-paper px-6 py-4 sm:px-8">
              <p className="max-w-[46ch] text-xs leading-relaxed text-ink-3">
                Illustrative model. Your figures are rebuilt from historian data during the pilot.
              </p>
              <ButtonLink href="#request" variant="secondary" className="min-h-10">
                Validate with your data
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 6. Deployment tiers                                                 */
/* ------------------------------------------------------------------ */

const TIER_ROWS: { spec: string; pilot: string; fabric: string }[] = [
  { spec: 'Scope', pilot: 'Single plant, selected lines', fabric: 'Multi-plant estate' },
  { spec: 'Edge', pilot: 'One DxMIP Edge Gateway', fabric: 'Gateway fleet, high-availability pairs' },
  { spec: 'Drivers', pilot: 'Full 40+ native PLC library', fabric: 'Full 40+ native PLC library' },
  { spec: 'Modules', pilot: 'MOD_01 UNS · MOD_02 OEE', fabric: 'MOD_01 – MOD_06, all modules' },
  { spec: 'ERP / MES', pilot: 'Read-only export', fabric: 'Bi-directional, SAP S/4HANA' },
  { spec: 'Security', pilot: 'Zero-trust edge tunnel', fabric: 'Zero-trust, SSO, audit evidence pack' },
  { spec: 'Hosting', pilot: 'DxMIP cloud', fabric: 'DxMIP cloud or your AWS IoT account' },
]

function Tiers() {
  const tiers = [
    {
      key: 'pilot' as const,
      code: 'TIER_A',
      name: 'Edge Pilot',
      summary:
        'Prove the data path on one plant. Connect your first lines and get a live OEE board running against real cycles.',
      cta: 'Deploy Sandbox',
      variant: 'secondary' as const,
    },
    {
      key: 'fabric' as const,
      code: 'TIER_B',
      name: 'Enterprise Fabric',
      summary:
        'Run every plant on one namespace, with all six modules, ERP write-back and the controls your security review will ask for.',
      cta: 'REQUEST_DEMO',
      variant: 'primary' as const,
    },
  ]
  return (
    <section id="deployment" aria-labelledby="deployment-title" className="border-b border-hairline">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <SectionHead
          id="deployment-title"
          tag="// 04_DEPLOYMENT"
          title="Start at one line. Scale to the fabric."
          lede="Both tiers run the same platform and the same driver library. The pilot's namespace carries straight into the enterprise deployment, with nothing rebuilt."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {tiers.map((t) => (
            <article
              key={t.key}
              aria-labelledby={`tier-${t.key}`}
              className={`relative flex flex-col border bg-sheet ${t.key === 'fabric' ? 'border-ink' : 'border-hairline'}`}
            >
              <Crosshairs />
              <header className="flex items-center justify-between border-b border-hairline px-6 py-3">
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-blueprint-text">
                  {t.code}
                </span>
                {t.key === 'fabric' ? (
                  <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-ink">
                    <span aria-hidden className="h-1.5 w-1.5 bg-amber" />
                    PRODUCTION SCALE
                  </span>
                ) : (
                  <span className="font-mono text-[10.5px] tracking-[0.06em] text-ink-3">EVALUATION</span>
                )}
              </header>
              <div className="px-6 pt-6 pb-2">
                <h3 id={`tier-${t.key}`} className="display text-[28px] leading-tight">
                  {t.name}
                </h3>
                <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-ink-3">{t.summary}</p>
              </div>
              <dl className="mt-4 border-t border-hairline">
                {TIER_ROWS.map((row) => (
                  <div
                    key={row.spec}
                    className="grid grid-cols-[110px_1fr] border-b border-hairline last:border-b-0 sm:grid-cols-[140px_1fr]"
                  >
                    <dt className="border-r border-hairline px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
                      {row.spec}
                    </dt>
                    <dd className="flex items-start gap-2 px-4 py-3 text-sm text-ink">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blueprint" strokeWidth={2.5} aria-hidden />
                      {row[t.key]}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto border-t border-hairline p-6">
                <ButtonLink href="#request" variant={t.variant} className="w-full">
                  {t.cta}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 7. Blueprint footer: technical demo request                         */
/* ------------------------------------------------------------------ */

type FormState = { name: string; email: string; company: string; plants: string; platform: string }
const EMPTY: FormState = { name: '', email: '', company: '', plants: '', platform: '' }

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

function RequestFooter() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState<string | null>(null)
  const id = useId()

  const set = (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid work email, e.g. name@plant.com.'
    if (!form.company.trim()) next.company = 'Enter your company.'
    if (!form.plants) next.plants = 'Select how many plants are in scope.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(form.email)
      setForm(EMPTY)
    }
  }

  const border = (k: keyof FormState) => (errors[k] ? 'border-amber' : 'border-ink-2')

  return (
    <footer id="request" aria-labelledby="request-title" className="blueprint-grid-dark text-paper">
      <div className="mx-auto max-w-[1280px] px-4 pt-20 pb-10 sm:px-6 lg:pt-24">
        <SectionHead
          id="request-title"
          dark
          tag="// 05_REQUEST"
          title="Book a technical demo with a platform engineer."
          lede="Bring your controller list and one line's downtime log. We map your tags into the namespace live and show the data path on your own equipment."
        />

        <div className="relative mt-12 grid border border-ink-2 bg-ink lg:grid-cols-12">
          <Crosshairs light />
          <div className="border-b border-ink-2 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-tint">
              Session agenda
            </p>
            <ol className="mt-5 space-y-4">
              {[
                ['T+00', 'Map your PLC and ERP estate'],
                ['T+15', 'Live tag mapping into the UNS'],
                ['T+35', 'OEE and ROI model on your figures'],
                ['T+50', 'Security architecture review'],
              ].map(([t, label]) => (
                <li
                  key={t}
                  className="grid grid-cols-[56px_1fr] items-baseline gap-2 border-b border-dashed border-ink-2 pb-3 last:border-b-0"
                >
                  <span className="figure text-xs text-amber">{t}</span>
                  <span className="text-[15px] text-paper">{label}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-8">
            {sent ? (
              <div
                role="status"
                className="flex h-full flex-col justify-center gap-4 border border-dashed border-blueprint p-8"
              >
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-amber">[REQUEST_RECEIVED]</p>
                <p className="display max-w-[24ch] text-2xl leading-tight text-paper">
                  We'll reply to {sent} to schedule your session.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(null)}
                  className="w-fit font-mono text-xs uppercase tracking-[0.06em] text-slate-tint underline underline-offset-4 hover:text-paper"
                >
                  Submit another request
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
                    placeholder="name@plant.com"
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
                <Field label="Plants in scope" htmlFor={`${id}-plants`} error={errors.plants}>
                  <div className="relative">
                    <select
                      id={`${id}-plants`}
                      value={form.plants}
                      onChange={set('plants')}
                      aria-invalid={!!errors.plants}
                      aria-describedby={errors.plants ? `${id}-plants-error` : undefined}
                      className={`${inputCls} ${border('plants')} appearance-none pr-10`}
                    >
                      <option value="">Select</option>
                      <option value="1">1 plant</option>
                      <option value="2-5">2 – 5 plants</option>
                      <option value="6-20">6 – 20 plants</option>
                      <option value="20+">20+ plants</option>
                    </select>
                    <ChevronDown
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-tint"
                    />
                  </div>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Primary PLC platform (optional)" htmlFor={`${id}-platform`}>
                    <div className="relative">
                      <select
                        id={`${id}-platform`}
                        value={form.platform}
                        onChange={set('platform')}
                        className={`${inputCls} border-ink-2 appearance-none pr-10`}
                      >
                        <option value="">Select</option>
                        <option>Siemens S7</option>
                        <option>Rockwell / Allen-Bradley</option>
                        <option>Modbus TCP devices</option>
                        <option>Mixed estate</option>
                      </select>
                      <ChevronDown
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-tint"
                      />
                    </div>
                  </Field>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-2 pt-6 sm:col-span-2">
                  <p className="max-w-[40ch] text-xs leading-relaxed text-slate-tint">
                    We use these details only to schedule your session.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex min-h-11 items-center gap-2 border border-amber bg-amber px-6 font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-amber-hover active:translate-y-px"
                  >
                    REQUEST_DEMO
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
            <dd className="text-paper">DXMIP-LP-001</dd>
            <dt>STATUS</dt>
            <dd className="flex items-center gap-1.5 text-paper">
              <span aria-hidden className="status-dot h-1.5 w-1.5 bg-amber" />
              OPERATIONAL · 99.99%
            </dd>
            <dt>COMPLIANCE</dt>
            <dd className="text-paper">ISO 27001 / SOC2</dd>
          </dl>
          <p className="flex items-end gap-2 md:col-span-3 md:justify-end">
            <Terminal className="h-3.5 w-3.5" aria-hidden />© {YEAR} DxMIP
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */

export default function App() {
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
        <Compatibility />
        <Capabilities />
        <RoiCalculator />
        <Tiers />
      </main>
      <RequestFooter />
    </>
  )
}
