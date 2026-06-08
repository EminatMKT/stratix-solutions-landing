import ModuleIcon from './ModuleIcon'

/**
 * Stylized CSS + SVG mockup of the Stratix Solutions dashboard.
 * Used as the fallback when a <ProductShot> has no real `src` screenshot.
 *
 * Two variants:
 *   - 'dashboard' — full app shell: sidebar + topbar + KPIs + chart + table
 *   - 'module'    — a single module surface: header + KPIs + chart
 *
 * Pure presentational — no data, no interactions.
 */

type Variant = 'dashboard' | 'module'

const SIDEBAR_ITEMS: { key: 'marketing' | 'billing' | 'research' | 'medical' | 'accounting' | 'directory' | 'admin' | 'hr'; active?: boolean }[] = [
  { key: 'marketing', active: true },
  { key: 'billing' },
  { key: 'research' },
  { key: 'medical' },
  { key: 'accounting' },
  { key: 'directory' },
  { key: 'admin' },
  { key: 'hr' },
]

export default function DashboardMockup({ variant = 'dashboard' }: { variant?: Variant }) {
  if (variant === 'module') return <ModuleSurface />
  return (
    <div className="absolute inset-0 grid grid-cols-[56px_1fr] bg-cream md:grid-cols-[68px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <TopBar title="Dashboard" subtitle="Q2 · 2026" />
        <DashboardContent />
      </div>
    </div>
  )
}

function Sidebar() {
  return (
    <aside className="flex flex-col items-center gap-2 bg-black py-3">
      <div className="grid h-8 w-8 place-items-center rounded-lg bg-violet font-display text-xs font-extrabold text-white">
        S
      </div>
      <div className="mt-2 h-px w-7 bg-white/10" />
      <div className="flex flex-1 flex-col items-center gap-1.5 pt-2">
        {SIDEBAR_ITEMS.map((s) => (
          <span
            key={s.key}
            className={`grid h-8 w-8 place-items-center rounded-lg transition ${
              s.active ? 'bg-violet text-white' : 'text-white/55 hover:bg-white/5'
            }`}
          >
            <ModuleIcon iconKey={s.key} className="h-4 w-4" />
          </span>
        ))}
      </div>
      <span className="h-7 w-7 rounded-full bg-violet-500/70" />
    </aside>
  )
}

function TopBar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-line bg-white px-5 py-3">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-mute">
          {subtitle}
        </div>
        <div className="text-sm font-bold text-slate-ink">{title}</div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden h-7 w-44 rounded-full bg-mist md:block" />
        <div className="grid h-7 w-7 place-items-center rounded-full bg-violet text-[10px] font-bold text-white">
          E
        </div>
      </div>
    </div>
  )
}

function DashboardContent() {
  return (
    <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        <Kpi label="Revenue" value="$ 124.8k" delta="+12.4%" tone="positive" />
        <Kpi label="New clients" value="28" delta="+6" tone="positive" />
        <Kpi label="Active campaigns" value="12" delta="+2" tone="neutral" />
        <Kpi label="Open tasks" value="47" delta="−9" tone="positive" />
      </div>

      <div className="grid flex-1 gap-3 lg:grid-cols-[1.4fr_1fr]">
        <ChartCard />
        <TableCard />
      </div>
    </div>
  )
}

function Kpi({
  label,
  value,
  delta,
  tone,
}: {
  label: string
  value: string
  delta: string
  tone: 'positive' | 'negative' | 'neutral'
}) {
  const deltaCls =
    tone === 'positive'
      ? 'text-emerald-600 bg-emerald-50'
      : tone === 'negative'
        ? 'text-rose-600 bg-rose-50'
        : 'text-slate-mute bg-slate-line/40'
  return (
    <div className="rounded-lg border border-slate-line bg-white p-3">
      <div className="text-[10px] font-medium uppercase tracking-wider text-slate-mute">
        {label}
      </div>
      <div className="mt-1 flex items-end justify-between gap-2">
        <div className="font-display text-base font-bold text-slate-ink">{value}</div>
        <div className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${deltaCls}`}>
          {delta}
        </div>
      </div>
    </div>
  )
}

function ChartCard() {
  return (
    <div className="flex flex-col rounded-lg border border-slate-line bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-mute">
            Revenue
          </div>
          <div className="font-display text-sm font-bold text-slate-ink">
            Last 12 months
          </div>
        </div>
        <div className="flex gap-1">
          {['1M', '3M', '12M'].map((b, i) => (
            <span
              key={b}
              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                i === 2 ? 'bg-violet text-white' : 'text-slate-mute'
              }`}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex-1">
        <svg viewBox="0 0 400 140" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Grid lines */}
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1="0"
              x2="400"
              y1={20 + i * 32}
              y2={20 + i * 32}
              stroke="#E4E4EE"
              strokeWidth="1"
            />
          ))}
          {/* Area */}
          <path
            d="M0,90 C40,82 70,70 110,68 C150,66 180,84 220,70 C260,56 290,32 330,24 C360,18 380,22 400,18 L400,140 L0,140 Z"
            fill="url(#chartFill)"
          />
          {/* Line */}
          <path
            d="M0,90 C40,82 70,70 110,68 C150,66 180,84 220,70 C260,56 290,32 330,24 C360,18 380,22 400,18"
            stroke="#4F46E5"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Dot */}
          <circle cx="330" cy="24" r="4.5" fill="#4F46E5" stroke="white" strokeWidth="2" />
        </svg>
      </div>
    </div>
  )
}

function TableCard() {
  const rows = [
    { name: 'EMC Medical Center', tag: 'Medical', amount: '$ 38.2k' },
    { name: 'Premier by Eminat', tag: 'Services', amount: '$ 22.5k' },
    { name: 'Vivi Negrete Found.', tag: 'NGO', amount: '$ 14.0k' },
    { name: 'Eminat Mentor', tag: 'Education', amount: '$ 9.7k' },
  ]
  return (
    <div className="flex flex-col rounded-lg border border-slate-line bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-mute">
            Top accounts
          </div>
          <div className="font-display text-sm font-bold text-slate-ink">June</div>
        </div>
        <span className="text-[10px] font-semibold text-violet">View all →</span>
      </div>
      <div className="mt-3 divide-y divide-slate-line/60">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2.5">
              <div className="grid h-6 w-6 place-items-center rounded-md bg-mist text-[10px] font-bold text-violet">
                {r.name[0]}
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-ink">{r.name}</div>
                <div className="text-[9px] uppercase tracking-wider text-slate-mute">
                  {r.tag}
                </div>
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-ink">{r.amount}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ModuleSurface() {
  return (
    <div className="absolute inset-0 grid grid-cols-[56px_1fr] bg-cream md:grid-cols-[68px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <TopBar title="Marketing · Campaigns" subtitle="Module" />
        <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
          <div className="grid grid-cols-3 gap-2.5">
            <Kpi label="Active" value="12" delta="+2" tone="positive" />
            <Kpi label="Reach" value="284k" delta="+18%" tone="positive" />
            <Kpi label="Conv. rate" value="4.6%" delta="+0.4" tone="positive" />
          </div>
          <div className="grid flex-1 gap-3 lg:grid-cols-[1fr_1fr]">
            <CampaignList />
            <ChartCard />
          </div>
        </div>
      </div>
    </div>
  )
}

function CampaignList() {
  const campaigns = [
    { name: 'EMC · Spring brand push', status: 'Live', color: '#10B981' },
    { name: 'Vivi Negrete · Tour 26', status: 'Live', color: '#10B981' },
    { name: 'Premier · LinkedIn ABM', status: 'Draft', color: '#F59E0B' },
    { name: 'Mentor · Cohort 06 ads', status: 'Review', color: '#6D5FF5' },
  ]
  return (
    <div className="flex flex-col rounded-lg border border-slate-line bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-mute">
            Campaigns
          </div>
          <div className="font-display text-sm font-bold text-slate-ink">This month</div>
        </div>
        <span className="rounded-full bg-violet px-2 py-0.5 text-[10px] font-bold text-white">
          + New
        </span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {campaigns.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-md border border-slate-line/70 px-2.5 py-2"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
              <div className="text-[11px] font-semibold text-slate-ink">{c.name}</div>
            </div>
            <span className="text-[10px] font-semibold text-slate-mute">{c.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
