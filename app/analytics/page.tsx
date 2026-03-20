"use client"

import { useState } from "react"
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts"
import {
  BarChart2, TrendingUp, Users, Eye, Zap,
  Bookmark, Image, Film, Grid3x3, CalendarRange, Check,
} from "lucide-react"
import { Separator } from "@/components/ui/separator"

// ─── Types ───────────────────────────────────────────────────────────────────

type Period = "7d" | "30d" | "90d" | "custom"
type PostType = "feed" | "reels" | "carrossel"

interface TopPost {
  title: string
  alcance: number
  curtidas: number
  comentarios: number
  salvos: number
  tipo: PostType
}

interface KpiSnapshot {
  impressoes: number
  engajamento: number
  seguidores: number
  postagens: number
  salvamentos: number
  impressoesDelta: number
  engajamentoDelta: number
  seguidoresDelta: number
  postagensDelta: number
  salvamentosDelta: number
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const POSTS_PERFORMANCE: TopPost[] = [
  { title: "Case Sancta CBD",         alcance: 5840, curtidas: 487, comentarios: 73,  salvos: 210, tipo: "carrossel" },
  { title: "3 erros de branding",      alcance: 4210, curtidas: 312, comentarios: 61,  salvos: 184, tipo: "carrossel" },
  { title: "Bastidores processo",      alcance: 3870, curtidas: 241, comentarios: 33,  salvos: 97,  tipo: "reels"    },
  { title: "Tom de voz da marca",      alcance: 3420, curtidas: 228, comentarios: 41,  salvos: 156, tipo: "feed"     },
  { title: "Naming de marcas",         alcance: 2980, curtidas: 198, comentarios: 27,  salvos: 118, tipo: "feed"     },
  { title: "EAA — identidade visual",  alcance: 2640, curtidas: 175, comentarios: 19,  salvos: 88,  tipo: "carrossel"},
  { title: "Design thinking prática",  alcance: 2310, curtidas: 154, comentarios: 22,  salvos: 74,  tipo: "reels"    },
  { title: "Adamá — making of",        alcance: 1980, curtidas: 132, comentarios: 15,  salvos: 63,  tipo: "reels"    },
]

const KPI_DATA: Record<"7d" | "30d" | "90d", KpiSnapshot> = {
  "7d": {
    impressoes: 12400,
    engajamento: 4.7,
    seguidores: 38,
    postagens: 3,
    salvamentos: 842,
    impressoesDelta: 8.2,
    engajamentoDelta: 0.3,
    seguidoresDelta: 12.5,
    postagensDelta: 1,
    salvamentosDelta: 15.4,
  },
  "30d": {
    impressoes: 48700,
    engajamento: 5.1,
    seguidores: 142,
    postagens: 11,
    salvamentos: 3210,
    impressoesDelta: 14.3,
    engajamentoDelta: 0.6,
    seguidoresDelta: 18.7,
    postagensDelta: 3,
    salvamentosDelta: 22.1,
  },
  "90d": {
    impressoes: 134200,
    engajamento: 4.9,
    seguidores: 389,
    postagens: 28,
    salvamentos: 8740,
    impressoesDelta: 21.8,
    engajamentoDelta: -0.2,
    seguidoresDelta: 27.4,
    postagensDelta: 5,
    salvamentosDelta: 31.6,
  },
}

// ─── Chart data ───────────────────────────────────────────────────────────────

const IMPRESSOES_DATA: Record<"7d" | "30d" | "90d", { date: string; value: number }[]> = {
  "7d": [
    { date: "14 mar", value: 1420 },
    { date: "15 mar", value: 1850 },
    { date: "16 mar", value: 1340 },
    { date: "17 mar", value: 2100 },
    { date: "18 mar", value: 1780 },
    { date: "19 mar", value: 2240 },
    { date: "20 mar", value: 1670 },
  ],
  "30d": [
    { date: "19 fev", value: 3200 },
    { date: "24 fev", value: 4100 },
    { date: "1 mar",  value: 3800 },
    { date: "6 mar",  value: 5200 },
    { date: "11 mar", value: 4600 },
    { date: "16 mar", value: 6100 },
    { date: "20 mar", value: 5700 },
  ],
  "90d": [
    { date: "dez",    value: 28000 },
    { date: "jan",    value: 35000 },
    { date: "fev",    value: 42000 },
    { date: "mar",    value: 49000 },
  ],
}

const SEGUIDORES_DATA: Record<"7d" | "30d" | "90d", { date: string; value: number }[]> = {
  "7d": [
    { date: "14 mar", value: 1102 },
    { date: "15 mar", value: 1108 },
    { date: "16 mar", value: 1113 },
    { date: "17 mar", value: 1121 },
    { date: "18 mar", value: 1127 },
    { date: "19 mar", value: 1134 },
    { date: "20 mar", value: 1140 },
  ],
  "30d": [
    { date: "19 fev", value: 998  },
    { date: "24 fev", value: 1021 },
    { date: "1 mar",  value: 1048 },
    { date: "6 mar",  value: 1074 },
    { date: "11 mar", value: 1097 },
    { date: "16 mar", value: 1121 },
    { date: "20 mar", value: 1140 },
  ],
  "90d": [
    { date: "dez",    value: 751  },
    { date: "jan",    value: 847  },
    { date: "fev",    value: 998  },
    { date: "mar",    value: 1140 },
  ],
}

const ENGAJAMENTO_DATA: Record<"7d" | "30d" | "90d", { date: string; value: number }[]> = {
  "7d": [
    { date: "14 mar", value: 3.8 },
    { date: "15 mar", value: 5.2 },
    { date: "16 mar", value: 4.1 },
    { date: "17 mar", value: 6.3 },
    { date: "18 mar", value: 4.7 },
    { date: "19 mar", value: 5.8 },
    { date: "20 mar", value: 4.4 },
  ],
  "30d": [
    { date: "19 fev", value: 3.9 },
    { date: "24 fev", value: 4.4 },
    { date: "1 mar",  value: 4.8 },
    { date: "6 mar",  value: 5.3 },
    { date: "11 mar", value: 5.6 },
    { date: "16 mar", value: 5.1 },
    { date: "20 mar", value: 5.4 },
  ],
  "90d": [
    { date: "dez",    value: 3.4 },
    { date: "jan",    value: 4.1 },
    { date: "fev",    value: 4.7 },
    { date: "mar",    value: 5.1 },
  ],
}

// ─── Custom period helpers ────────────────────────────────────────────────────

function daysBetween(start: string, end: string): number {
  const ms = new Date(end).getTime() - new Date(start).getTime()
  return Math.max(1, Math.round(ms / 86_400_000))
}

function interpolateKpi(days: number): KpiSnapshot {
  const t = Math.min(1, Math.max(0, (days - 7) / 83))
  const lerp = (a: number, b: number) => a + (b - a) * t
  return {
    impressoes:        Math.round(lerp(12400,  134200)),
    engajamento:       parseFloat(lerp(4.7,    4.9).toFixed(1)),
    seguidores:        Math.round(lerp(38,     389)),
    postagens:         Math.round(lerp(3,      28)),
    salvamentos:       Math.round(lerp(842,    8740)),
    impressoesDelta:   parseFloat(lerp(8.2,    21.8).toFixed(1)),
    engajamentoDelta:  parseFloat(lerp(0.3,    -0.2).toFixed(1)),
    seguidoresDelta:   parseFloat(lerp(12.5,   27.4).toFixed(1)),
    postagensDelta:    Math.round(lerp(1,      5)),
    salvamentosDelta:  parseFloat(lerp(15.4,   31.6).toFixed(1)),
  }
}

function generateCustomChartData(start: string, end: string) {
  const days = daysBetween(start, end)
  const points = Math.min(days, 8)
  const fmt = (d: Date) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "")

  return Array.from({ length: points }, (_, i) => {
    const t = points === 1 ? 0 : i / (points - 1)
    const date = new Date(start)
    date.setDate(date.getDate() + Math.round(t * days))
    const noise = 0.85 + Math.sin(i * 2.4) * 0.15
    return {
      date: fmt(date),
      impressoes:  Math.round((3200 + t * 46000) * noise),
      seguidores:  Math.round(998  + t * 142),
      engajamento: parseFloat(((3.8 + t * 1.4) * noise).toFixed(1)),
    }
  })
}

// ─── Sub-components ──────────────────────────────────────────────────────────

const TYPE_ICON: Record<PostType, React.ReactNode> = {
  feed:      <Image  className="w-3.5 h-3.5 text-muted-foreground/50" />,
  reels:     <Film   className="w-3.5 h-3.5 text-purple-400/70" />,
  carrossel: <Grid3x3 className="w-3.5 h-3.5 text-blue-400/70" />,
}

function DeltaBadge({ delta, suffix = "%" }: { delta: number; suffix?: string }) {
  const positive = delta >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10px] font-medium ${positive ? "text-emerald-400" : "text-red-400"}`}>
      {positive ? "↑" : "↓"} {Math.abs(delta)}{suffix}
    </span>
  )
}

function KpiCard({
  label,
  value,
  delta,
  suffix = "%",
  deltaLabel = "vs período anterior",
  icon,
  accentColor,
}: {
  label: string
  value: string | number
  delta: number
  suffix?: string
  deltaLabel?: string
  icon: React.ReactNode
  accentColor: string
}) {
  return (
    <div className={`rounded-xl border border-border bg-card px-5 py-5 ring-1 ring-white/[0.07] border-l-2 ${accentColor} flex flex-col gap-3`}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60">{label}</span>
        <span className="text-muted-foreground/40">{icon}</span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-3xl font-bold tabular-nums leading-none">{value}</span>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/50">
          <DeltaBadge delta={delta} suffix={suffix} />
          <span>{deltaLabel}</span>
        </div>
      </div>
    </div>
  )
}

function ChartCard({ title, subtitle, children }: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card px-5 py-5 ring-1 ring-white/[0.07] flex flex-col gap-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        {subtitle && <p className="text-xs text-muted-foreground/60 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [period, setPeriod]           = useState<Period>("30d")
  const [showCustom, setShowCustom]   = useState(false)
  const [customStart, setCustomStart] = useState("")
  const [customEnd, setCustomEnd]     = useState("")
  const [appliedRange, setAppliedRange] = useState<{ start: string; end: string; days: number } | null>(null)

  const isCustomActive = period === "custom" && appliedRange !== null

  // Resolve KPI and chart data
  const kpi = isCustomActive
    ? interpolateKpi(appliedRange!.days)
    : KPI_DATA[period as "7d" | "30d" | "90d"]

  const customChartData = isCustomActive ? generateCustomChartData(appliedRange!.start, appliedRange!.end) : null

  const impressoesData  = customChartData ? customChartData.map(d => ({ date: d.date, value: d.impressoes }))  : IMPRESSOES_DATA[period as "7d" | "30d" | "90d"]
  const seguidoresData  = customChartData ? customChartData.map(d => ({ date: d.date, value: d.seguidores }))  : SEGUIDORES_DATA[period as "7d" | "30d" | "90d"]
  const engajamentoData = customChartData ? customChartData.map(d => ({ date: d.date, value: d.engajamento })) : ENGAJAMENTO_DATA[period as "7d" | "30d" | "90d"]

  function applyCustomRange() {
    if (!customStart || !customEnd || customEnd < customStart) return
    const days = daysBetween(customStart, customEnd)
    setAppliedRange({ start: customStart, end: customEnd, days })
    setPeriod("custom")
    setShowCustom(false)
  }

  function formatCustomLabel() {
    if (!appliedRange) return "Personalizado"
    const fmt = (s: string) => new Date(s + "T00:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "")
    return `${fmt(appliedRange.start)} – ${fmt(appliedRange.end)}`
  }

  return (
    <div className="p-8 gap-6 flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <BarChart2 className="w-5 h-5 text-violet-400" />
            <h1 className="text-xl font-semibold tracking-tight leading-none">Analytics</h1>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-1">Desempenho do perfil no Instagram</p>
        </div>

        {/* Period selector */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {(["7d", "30d", "90d"] as const).map(p => (
            <button
              key={p}
              onClick={() => { setPeriod(p); setShowCustom(false); }}
              className={
                period === p
                  ? "bg-foreground text-background border-transparent rounded-lg px-3.5 py-1.5 text-xs font-medium"
                  : "border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-white/[0.15] rounded-lg px-3.5 py-1.5 text-xs font-medium border"
              }
            >
              {p === "7d" ? "7 dias" : p === "30d" ? "30 dias" : "90 dias"}
            </button>
          ))}

          {/* Custom range button */}
          <button
            onClick={() => { setShowCustom(v => !v); }}
            className={[
              "flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium border transition-colors",
              period === "custom"
                ? "bg-violet-400/10 text-violet-400 border-violet-400/25"
                : showCustom
                ? "bg-white/[0.05] text-foreground border-white/[0.15]"
                : "border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-white/[0.15]",
            ].join(" ")}
          >
            <CalendarRange className="w-3.5 h-3.5" />
            {period === "custom" ? formatCustomLabel() : "Personalizado"}
          </button>
        </div>
      </div>

      {/* Custom date range panel */}
      {showCustom && (
        <div className="rounded-xl border border-white/[0.08] bg-card ring-1 ring-white/[0.07] px-5 py-4 flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Data inicial</label>
            <input
              type="date"
              value={customStart}
              onChange={e => setCustomStart(e.target.value)}
              max={customEnd || undefined}
              className="h-9 rounded-lg border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-colors focus:border-ring [color-scheme:dark]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Data final</label>
            <input
              type="date"
              value={customEnd}
              onChange={e => setCustomEnd(e.target.value)}
              min={customStart || undefined}
              className="h-9 rounded-lg border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-colors focus:border-ring [color-scheme:dark]"
            />
          </div>
          <button
            onClick={applyCustomRange}
            disabled={!customStart || !customEnd || customEnd < customStart}
            className="flex items-center gap-1.5 h-9 rounded-lg px-4 text-xs font-medium bg-primary text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
          >
            <Check className="w-3.5 h-3.5" />
            Aplicar
          </button>
          {customStart && customEnd && customEnd >= customStart && (
            <p className="text-[11px] text-muted-foreground/50 self-end pb-2">
              {daysBetween(customStart, customEnd)} dias selecionados
            </p>
          )}
        </div>
      )}

      <Separator className="opacity-20" />

      {/* KPI grid — 4 cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Impressões"
          value={kpi.impressoes.toLocaleString("pt-BR")}
          delta={kpi.impressoesDelta}
          suffix="%"
          icon={<Eye className="w-4 h-4" />}
          accentColor="border-l-violet-400"
        />
        <KpiCard
          label="Engajamento"
          value={`${kpi.engajamento}%`}
          delta={kpi.engajamentoDelta}
          suffix=" p.p."
          icon={<Zap className="w-4 h-4" />}
          accentColor="border-l-pink-400"
        />
        <KpiCard
          label="Novos seguidores"
          value={`+${kpi.seguidores}`}
          delta={kpi.seguidoresDelta}
          suffix="%"
          icon={<Users className="w-4 h-4" />}
          accentColor="border-l-emerald-400"
        />
        <KpiCard
          label="Posts publicados"
          value={kpi.postagens}
          delta={kpi.postagensDelta}
          suffix=""
          deltaLabel="vs período anterior"
          icon={<TrendingUp className="w-4 h-4" />}
          accentColor="border-l-blue-400"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartCard title="Impressões" subtitle="Alcance total no período">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={impressoesData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="impressoesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                itemStyle={{ color: "#8b5cf6" }}
              />
              <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fill="url(#impressoesGrad)" name="Impressões" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Seguidores" subtitle="Crescimento da base">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={seguidoresData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="seguidoresGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#34d399" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                itemStyle={{ color: "#34d399" }}
              />
              <Area type="monotone" dataKey="value" stroke="#34d399" strokeWidth={2} fill="url(#seguidoresGrad)" name="Seguidores" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Taxa de Engajamento" subtitle="Percentual por publicação">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={engajamentoData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} unit="%" />
            <Tooltip
              contentStyle={{ background: "hsl(var(--card))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: "rgba(255,255,255,0.5)" }}
              itemStyle={{ color: "#f472b6" }}
              formatter={(v) => [`${v}%`, "Engajamento"]}
            />
            <Bar dataKey="value" fill="#f472b6" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Engajamento" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Top Posts Table */}
      <div className="rounded-xl border border-border bg-card px-5 py-5 ring-1 ring-white/[0.07] flex flex-col gap-4">
        <div>
          <p className="text-sm font-medium">Top posts por alcance</p>
          <p className="text-xs text-muted-foreground/60 mt-0.5">Melhores publicações do período histórico</p>
        </div>
        <div className="rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="px-5 py-3.5 text-left text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50 w-8">#</th>
                <th className="px-5 py-3.5 text-left text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Publicação</th>
                <th className="px-5 py-3.5 text-right text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Alcance</th>
                <th className="px-5 py-3.5 text-right text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Curtidas</th>
                <th className="px-5 py-3.5 text-right text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Coment.</th>
                <th className="px-5 py-3.5 text-right text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">
                  <span className="flex items-center justify-end gap-1"><Bookmark className="w-3.5 h-3.5" /> Salvos</span>
                </th>
                <th className="px-5 py-3.5 text-right text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Engaj%</th>
              </tr>
            </thead>
            <tbody>
              {POSTS_PERFORMANCE.map((post, i) => {
                const engaj = ((post.curtidas + post.comentarios + post.salvos) / post.alcance * 100).toFixed(1)
                return (
                  <tr key={i} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5 text-[11px] font-medium text-muted-foreground/40 tabular-nums">{i + 1}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="shrink-0">{TYPE_ICON[post.tipo]}</span>
                        <span className="text-[13px] font-medium text-foreground/90 truncate max-w-[180px]">{post.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right text-[12px] tabular-nums text-muted-foreground/80">{post.alcance.toLocaleString("pt-BR")}</td>
                    <td className="px-5 py-3.5 text-right text-[12px] tabular-nums text-muted-foreground/80">{post.curtidas}</td>
                    <td className="px-5 py-3.5 text-right text-[12px] tabular-nums text-muted-foreground/80">{post.comentarios}</td>
                    <td className="px-5 py-3.5 text-right text-[12px] tabular-nums font-medium text-amber-400">{post.salvos}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium text-emerald-400 border-emerald-400/20 bg-emerald-400/5">
                        {engaj}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
