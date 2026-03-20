"use client";

import { useState } from "react";
import {
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronUp,
  ChevronDown,
  Instagram,
  Youtube,
  Linkedin,
  Music2,
  ExternalLink,
  X,
  Heart,
  MessageCircle,
  BarChart2,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Platform = "instagram" | "youtube" | "tiktok" | "linkedin";
type Trend = "up" | "down" | "flat";
type SortKey = "seguidores" | "engajamento" | "postsUltimos30d" | "frequencia" | "crescimento";
type SortDir = "asc" | "desc";

interface GrowthPoint { value: number }

interface RecentPost {
  id: string;
  title: string;
  curtidas: number;
  comentarios: number;
  data: string;
  tipo: string;
}

interface Competitor {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  category: string;
  seguidores: number;
  engajamento: number;
  postsUltimos30d: number;
  frequencia: number;
  crescimento: number;
  ultimoPost: string;
  trend: Trend;
  growth: GrowthPoint[];
  recentPosts: RecentPost[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function makeGrowth(base: number, trend: Trend): GrowthPoint[] {
  const points: GrowthPoint[] = [];
  let v = base;
  for (let i = 0; i < 12; i++) {
    const delta = trend === "up"
      ? Math.random() * 800 + 100
      : trend === "down"
      ? -(Math.random() * 600 + 100)
      : (Math.random() - 0.5) * 400;
    v = Math.max(0, v + delta);
    points.push({ value: Math.round(v) });
  }
  return points;
}

function formatNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + "k";
  return String(n);
}

const PLATFORM_META: Record<Platform, { label: string; color: string; icon: React.ReactNode }> = {
  instagram: { label: "Instagram", color: "text-pink-400",  icon: <Instagram className="w-3.5 h-3.5" /> },
  youtube:   { label: "YouTube",   color: "text-red-400",   icon: <Youtube   className="w-3.5 h-3.5" /> },
  tiktok:    { label: "TikTok",    color: "text-cyan-400",  icon: <Music2    className="w-3.5 h-3.5" /> },
  linkedin:  { label: "LinkedIn",  color: "text-blue-400",  icon: <Linkedin  className="w-3.5 h-3.5" /> },
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const INITIAL_COMPETITORS: Competitor[] = [
  {
    id: "1",
    name: "Agência Pulse",
    handle: "@agenciapulse",
    platform: "instagram",
    category: "Agência",
    seguidores: 52000,
    engajamento: 4.2,
    postsUltimos30d: 28,
    frequencia: 7.0,
    crescimento: 2.1,
    ultimoPost: "2026-03-20",
    trend: "up",
    growth: makeGrowth(45000, "up"),
    recentPosts: [
      { id: "r1", title: "Tendências de branding 2026", curtidas: 2100, comentarios: 134, data: "20 mar", tipo: "Carrossel" },
      { id: "r2", title: "Case: rebrand de startup",   curtidas: 1840, comentarios: 98,  data: "18 mar", tipo: "Feed" },
      { id: "r3", title: "5 ferramentas de design",    curtidas: 1560, comentarios: 72,  data: "15 mar", tipo: "Reels" },
    ],
  },
  {
    id: "2",
    name: "Studio Forma",
    handle: "@studioforma",
    platform: "instagram",
    category: "Estúdio",
    seguidores: 38500,
    engajamento: 5.8,
    postsUltimos30d: 18,
    frequencia: 4.5,
    crescimento: 3.4,
    ultimoPost: "2026-03-19",
    trend: "up",
    growth: makeGrowth(32000, "up"),
    recentPosts: [
      { id: "r4", title: "Identidade visual para restaurante", curtidas: 3200, comentarios: 210, data: "19 mar", tipo: "Feed" },
      { id: "r5", title: "Portfolio: marca de moda",           curtidas: 2900, comentarios: 187, data: "16 mar", tipo: "Carrossel" },
      { id: "r6", title: "Processo criativo do zero",          curtidas: 2100, comentarios: 143, data: "12 mar", tipo: "Reels" },
    ],
  },
  {
    id: "3",
    name: "Rebrand Co.",
    handle: "@rebrandco",
    platform: "linkedin",
    category: "Consultoria",
    seguidores: 14200,
    engajamento: 6.1,
    postsUltimos30d: 12,
    frequencia: 3.0,
    crescimento: 1.8,
    ultimoPost: "2026-03-18",
    trend: "flat",
    growth: makeGrowth(13000, "flat"),
    recentPosts: [
      { id: "r7", title: "Por que o branding falha em PMEs",  curtidas: 980,  comentarios: 62, data: "18 mar", tipo: "Feed" },
      { id: "r8", title: "ROI de identidade visual: dados",   curtidas: 870,  comentarios: 54, data: "14 mar", tipo: "Feed" },
      { id: "r9", title: "Checklist de rebranding em 2026",   curtidas: 740,  comentarios: 41, data: "10 mar", tipo: "Feed" },
    ],
  },
  {
    id: "4",
    name: "Visual Lab",
    handle: "@visuallab",
    platform: "instagram",
    category: "Estúdio",
    seguidores: 71000,
    engajamento: 3.5,
    postsUltimos30d: 32,
    frequencia: 8.0,
    crescimento: 0.9,
    ultimoPost: "2026-03-20",
    trend: "down",
    growth: makeGrowth(75000, "down"),
    recentPosts: [
      { id: "r10", title: "Logos que marcaram 2025",        curtidas: 4200, comentarios: 198, data: "20 mar", tipo: "Carrossel" },
      { id: "r11", title: "Tipografia: tendências do ano",  curtidas: 3100, comentarios: 142, data: "17 mar", tipo: "Feed" },
      { id: "r12", title: "Mini doc: criando uma marca",    curtidas: 2800, comentarios: 167, data: "13 mar", tipo: "Reels" },
    ],
  },
  {
    id: "5",
    name: "BrandMakers BR",
    handle: "@brandmakersbr",
    platform: "youtube",
    category: "Educação",
    seguidores: 89000,
    engajamento: 2.9,
    postsUltimos30d: 8,
    frequencia: 2.0,
    crescimento: 5.2,
    ultimoPost: "2026-03-17",
    trend: "up",
    growth: makeGrowth(78000, "up"),
    recentPosts: [
      { id: "r13", title: "Branding do zero ao avançado",     curtidas: 5600, comentarios: 312, data: "17 mar", tipo: "Vídeo" },
      { id: "r14", title: "Figma para identidade visual",     curtidas: 4900, comentarios: 278, data: "10 mar", tipo: "Vídeo" },
      { id: "r15", title: "Como cobrar por design de marca",  curtidas: 4200, comentarios: 241, data: "03 mar", tipo: "Vídeo" },
    ],
  },
  {
    id: "6",
    name: "DesignFlow",
    handle: "@designflow",
    platform: "tiktok",
    category: "Conteúdo",
    seguidores: 210000,
    engajamento: 8.7,
    postsUltimos30d: 60,
    frequencia: 15.0,
    crescimento: 12.4,
    ultimoPost: "2026-03-20",
    trend: "up",
    growth: makeGrowth(180000, "up"),
    recentPosts: [
      { id: "r16", title: "Redesign em 60 segundos",         curtidas: 28000, comentarios: 1840, data: "20 mar", tipo: "Shorts" },
      { id: "r17", title: "Cor que mais converte em 2026",   curtidas: 24000, comentarios: 1520, data: "19 mar", tipo: "Shorts" },
      { id: "r18", title: "Logo boa vs logo ruim: sabia?",   curtidas: 19000, comentarios: 1100, data: "18 mar", tipo: "Shorts" },
    ],
  },
  {
    id: "7",
    name: "Pereira Comunicação",
    handle: "@pereiracomm",
    platform: "instagram",
    category: "Agência",
    seguidores: 18400,
    engajamento: 7.2,
    postsUltimos30d: 22,
    frequencia: 5.5,
    crescimento: 4.8,
    ultimoPost: "2026-03-20",
    trend: "up",
    growth: makeGrowth(16000, "up"),
    recentPosts: [
      { id: "r19", title: "Case: clínica estética rebrand",  curtidas: 1120, comentarios: 67, data: "20 mar", tipo: "Carrossel" },
      { id: "r20", title: "Identidade visual para SaaS BR",  curtidas: 890,  comentarios: 43, data: "18 mar", tipo: "Feed" },
      { id: "r21", title: "Processo: da pesquisa ao visual", curtidas: 740,  comentarios: 38, data: "15 mar", tipo: "Reels" },
    ],
  },
  {
    id: "8",
    name: "Criativo Digital",
    handle: "@criativodigital",
    platform: "tiktok",
    category: "Conteúdo",
    seguidores: 128000,
    engajamento: 11.4,
    postsUltimos30d: 48,
    frequencia: 12.0,
    crescimento: 18.2,
    ultimoPost: "2026-03-20",
    trend: "up",
    growth: makeGrowth(95000, "up"),
    recentPosts: [
      { id: "r22", title: "Como ganhar 1k seguidores em 7 dias", curtidas: 42000, comentarios: 2800, data: "20 mar", tipo: "Shorts" },
      { id: "r23", title: "Branding vs identidade visual",       curtidas: 38000, comentarios: 1940, data: "19 mar", tipo: "Shorts" },
      { id: "r24", title: "3 fontes gratuitas que parecem premium", curtidas: 29000, comentarios: 1320, data: "18 mar", tipo: "Shorts" },
    ],
  },
];

// ─── Sparkline ────────────────────────────────────────────────────────────────
function Sparkline({ data, trend }: { data: GrowthPoint[]; trend: Trend }) {
  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  const color = trend === "up" ? "#4ade80" : trend === "down" ? "#f87171" : "#94a3b8";
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── TrendIcon ────────────────────────────────────────────────────────────────
function TrendIcon({ trend }: { trend: Trend }) {
  if (trend === "up")   return <TrendingUp   className="w-3.5 h-3.5 text-green-400" />;
  if (trend === "down") return <TrendingDown className="w-3.5 h-3.5 text-red-400" />;
  return <Minus className="w-3.5 h-3.5 text-muted-foreground/50" />;
}

// ─── PlatformBadge ────────────────────────────────────────────────────────────
function PlatformBadge({ platform }: { platform: Platform }) {
  const meta = PLATFORM_META[platform];
  return (
    <span className={`flex items-center gap-1 ${meta.color} text-[10px] font-medium`}>
      {meta.icon}
      {meta.label}
    </span>
  );
}

// ─── SortButton ───────────────────────────────────────────────────────────────
function SortButton({
  label, sortKey, active, dir, onClick,
}: {
  label: string; sortKey: SortKey; active: boolean; dir: SortDir; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
    >
      {label}
      {active ? (
        dir === "desc" ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />
      ) : (
        <ChevronDown className="w-3 h-3 opacity-30" />
      )}
    </button>
  );
}

// ─── Detail Dialog ────────────────────────────────────────────────────────────
function CompetitorDialog({ competitor, onClose }: { competitor: Competitor; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="rounded-xl border border-border bg-card w-full max-w-lg ring-1 ring-white/[0.07] flex flex-col gap-0 overflow-hidden">
        {/* Header */}
        <div className="px-5 py-5 flex items-start justify-between border-b border-border">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">{competitor.name}</p>
            <div className="flex items-center gap-2">
              <PlatformBadge platform={competitor.platform} />
              <span className="text-[10px] text-muted-foreground/50">{competitor.handle}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/[0.06] text-muted-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {/* Stats */}
        <div className="px-5 py-4 grid grid-cols-3 gap-3 border-b border-border">
          {[
            { label: "Seguidores",   value: formatNum(competitor.seguidores) },
            { label: "Engajamento",  value: `${competitor.engajamento}%` },
            { label: "Posts/30d",    value: String(competitor.postsUltimos30d) },
            { label: "Crescimento",  value: `+${competitor.crescimento}%` },
            { label: "Frequência",   value: `${competitor.frequencia}x/sem` },
            { label: "Último post",  value: competitor.ultimoPost.split("-").reverse().join("/") },
          ].map((s) => (
            <div key={s.label} className="rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] px-3 py-2.5 flex flex-col gap-1">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground/50">{s.label}</p>
              <p className="text-sm font-semibold tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>
        {/* Recent Posts */}
        <div className="px-5 py-4 flex flex-col gap-3">
          <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Posts recentes</p>
          {competitor.recentPosts.map((post) => (
            <div key={post.id} className="rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{post.title}</p>
                <span className="text-[10px] text-muted-foreground/50">{post.data} · {post.tipo}</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground/60 flex-shrink-0">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{formatNum(post.curtidas)}</span>
                <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{formatNum(post.comentarios)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ConcorrentesPage() {
  const [competitors] = useState<Competitor[]>(INITIAL_COMPETITORS);
  const [sortKey, setSortKey] = useState<SortKey>("seguidores");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [dialogId, setDialogId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Platform | "all">("all");

  const filtered = filter === "all" ? competitors : competitors.filter((c) => c.platform === filter);

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    return sortDir === "desc" ? (bv as number) - (av as number) : (av as number) - (bv as number);
  });

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    else { setSortKey(key); setSortDir("desc"); }
  }

  const totalSeguidores = competitors.reduce((s, c) => s + c.seguidores, 0);
  const avgEngajamento  = (competitors.reduce((s, c) => s + c.engajamento, 0) / competitors.length).toFixed(1);
  const avgFrequencia   = (competitors.reduce((s, c) => s + c.frequencia,  0) / competitors.length).toFixed(1);

  const dialogCompetitor = dialogId ? competitors.find((c) => c.id === dialogId) : null;

  const FILTERS: { value: Platform | "all"; label: string }[] = [
    { value: "all",       label: "Todos" },
    { value: "instagram", label: "Instagram" },
    { value: "youtube",   label: "YouTube" },
    { value: "tiktok",    label: "TikTok" },
    { value: "linkedin",  label: "LinkedIn" },
  ];

  return (
    <>
      {dialogCompetitor && (
        <CompetitorDialog competitor={dialogCompetitor} onClose={() => setDialogId(null)} />
      )}

      <div className="p-8 gap-6 flex flex-col flex-1">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-muted-foreground" />
            <h1 className="text-xl font-semibold tracking-tight leading-none">Análise de Concorrentes</h1>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-1">Monitoramento de perfis e benchmarking competitivo</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-4 gap-3">
          <div className="rounded-xl border border-border bg-card px-5 py-4 flex flex-col gap-2 ring-1 ring-white/[0.07] border-l-2 border-l-violet-400">
            <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Perfis rastreados</p>
            <p className="text-3xl font-bold mt-2 leading-none tabular-nums text-violet-400">{competitors.length}</p>
            <p className="text-[11px] text-muted-foreground/40 mt-1">concorrentes monitorados</p>
          </div>
          <div className="rounded-xl border border-border bg-card px-5 py-4 flex flex-col gap-2 ring-1 ring-white/[0.07] border-l-2 border-l-blue-400">
            <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Total de seguidores</p>
            <p className="text-3xl font-bold mt-2 leading-none tabular-nums text-blue-400">{formatNum(totalSeguidores)}</p>
            <p className="text-[11px] text-muted-foreground/40 mt-1">soma de todos os perfis</p>
          </div>
          <div className="rounded-xl border border-border bg-card px-5 py-4 flex flex-col gap-2 ring-1 ring-white/[0.07] border-l-2 border-l-pink-400">
            <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Engaj. médio</p>
            <p className="text-3xl font-bold mt-2 leading-none tabular-nums text-pink-400">{avgEngajamento}%</p>
            <p className="text-[11px] text-muted-foreground/40 mt-1">média entre concorrentes</p>
          </div>
          <div className="rounded-xl border border-border bg-card px-5 py-4 flex flex-col gap-2 ring-1 ring-white/[0.07] border-l-2 border-l-green-400">
            <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Frequência média</p>
            <p className="text-3xl font-bold mt-2 leading-none tabular-nums text-green-400">{avgFrequencia}x</p>
            <p className="text-[11px] text-muted-foreground/40 mt-1">posts por semana</p>
          </div>
        </div>

        {/* Platform Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={
                filter === f.value
                  ? "bg-foreground text-background border-transparent rounded-lg px-3.5 py-1.5 text-xs font-medium"
                  : "border-white/[0.08] text-muted-foreground hover:text-foreground rounded-lg px-3.5 py-1.5 text-xs font-medium border"
              }
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card ring-1 ring-white/[0.07] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3.5 text-left text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Perfil</th>
                <th className="px-5 py-3.5 text-left text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Plataforma</th>
                <th className="px-5 py-3.5 text-right">
                  <SortButton label="Seguidores" sortKey="seguidores" active={sortKey === "seguidores"} dir={sortDir} onClick={() => handleSort("seguidores")} />
                </th>
                <th className="px-5 py-3.5 text-right">
                  <SortButton label="Engaj." sortKey="engajamento" active={sortKey === "engajamento"} dir={sortDir} onClick={() => handleSort("engajamento")} />
                </th>
                <th className="px-5 py-3.5 text-right">
                  <SortButton label="Posts/30d" sortKey="postsUltimos30d" active={sortKey === "postsUltimos30d"} dir={sortDir} onClick={() => handleSort("postsUltimos30d")} />
                </th>
                <th className="px-5 py-3.5 text-right">
                  <SortButton label="Freq." sortKey="frequencia" active={sortKey === "frequencia"} dir={sortDir} onClick={() => handleSort("frequencia")} />
                </th>
                <th className="px-5 py-3.5 text-right">
                  <SortButton label="Cresc." sortKey="crescimento" active={sortKey === "crescimento"} dir={sortDir} onClick={() => handleSort("crescimento")} />
                </th>
                <th className="px-5 py-3.5 text-left text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Tendência</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody>
              {sorted.map((c) => (
                <>
                  <tr
                    key={c.id}
                    className="border-b border-border/50 hover:bg-white/[0.02] cursor-pointer transition-colors"
                    onClick={() => setExpandedId(expandedId === c.id ? null : c.id)}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-semibold">{c.name}</span>
                        <span className="text-[10px] text-muted-foreground/50">{c.handle}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5"><PlatformBadge platform={c.platform} /></td>
                    <td className="px-5 py-3.5 text-right text-xs tabular-nums font-medium">{formatNum(c.seguidores)}</td>
                    <td className="px-5 py-3.5 text-right text-xs tabular-nums font-medium">{c.engajamento}%</td>
                    <td className="px-5 py-3.5 text-right text-xs tabular-nums font-medium">{c.postsUltimos30d}</td>
                    <td className="px-5 py-3.5 text-right text-xs tabular-nums font-medium">{c.frequencia}x</td>
                    <td className="px-5 py-3.5 text-right text-xs tabular-nums font-medium">+{c.crescimento}%</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <TrendIcon trend={c.trend} />
                        <Sparkline data={c.growth} trend={c.trend} />
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => { e.stopPropagation(); setDialogId(c.id); }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/[0.06] text-muted-foreground"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setExpandedId(expandedId === c.id ? null : c.id); }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/[0.06] text-muted-foreground"
                        >
                          {expandedId === c.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </td>
                  </tr>

                  {expandedId === c.id && (
                    <tr key={`${c.id}-expanded`} className="border-b border-border/50 bg-white/[0.01]">
                      <td colSpan={9} className="px-5 py-4">
                        <div className="flex flex-col gap-3">
                          <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50">Posts recentes</p>
                          <div className="grid grid-cols-3 gap-3">
                            {c.recentPosts.map((post) => (
                              <div
                                key={post.id}
                                className="rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] px-4 py-3 flex flex-col gap-2"
                              >
                                <p className="text-xs font-medium leading-snug">{post.title}</p>
                                <div className="flex items-center gap-3 text-[10px] text-muted-foreground/60">
                                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{formatNum(post.curtidas)}</span>
                                  <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{formatNum(post.comentarios)}</span>
                                  <span className="ml-auto text-muted-foreground/40">{post.data}</span>
                                </div>
                                <span className="text-[10px] uppercase tracking-widest text-muted-foreground/40">{post.tipo}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
