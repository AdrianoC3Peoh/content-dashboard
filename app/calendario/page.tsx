"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Youtube,
  Linkedin,
  Music2,
  X,
  CheckCircle2,
  Clock,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Platform = "instagram" | "youtube" | "tiktok" | "linkedin";
type Status = "publicado" | "agendado" | "rascunho";
type PostType = "feed" | "reels" | "carrossel" | "video" | "shorts";

interface Post {
  id: string;
  title: string;
  platform: Platform;
  status: Status;
  date: string; // YYYY-MM-DD
  type: PostType;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const POSTS: Post[] = [
  { id: "1",  title: "Como construir uma identidade visual forte", platform: "instagram", status: "publicado", date: "2026-03-03", type: "carrossel" },
  { id: "2",  title: "5 erros de branding que destroem marcas", platform: "instagram", status: "publicado", date: "2026-03-05", type: "reels" },
  { id: "3",  title: "Rebranding: quando e por quê fazer", platform: "youtube",   status: "publicado", date: "2026-03-07", type: "video" },
  { id: "4",  title: "Paleta de cores: guia completo",           platform: "instagram", status: "publicado", date: "2026-03-08", type: "carrossel" },
  { id: "5",  title: "Typography trends 2026",                   platform: "linkedin",  status: "publicado", date: "2026-03-10", type: "feed" },
  { id: "6",  title: "Logo minimalista x maximalista",           platform: "instagram", status: "publicado", date: "2026-03-12", type: "reels" },
  { id: "7",  title: "Case NucleoTCM: rebrand Farmácia",        platform: "instagram", status: "publicado", date: "2026-03-15", type: "carrossel" },
  { id: "8",  title: "Tendências de design para Q2 2026",        platform: "linkedin",  status: "publicado", date: "2026-03-18", type: "feed" },
  { id: "9",  title: "Behind the scenes: brand book",            platform: "instagram", status: "publicado", date: "2026-03-19", type: "reels" },
  { id: "10", title: "Tutorial Figma: sistema de design",        platform: "youtube",   status: "publicado", date: "2026-03-20", type: "video" },
  { id: "11", title: "3 fontes gratuitas para identidade visual",platform: "tiktok",    status: "agendado",  date: "2026-03-22", type: "shorts" },
  { id: "12", title: "O que é brand equity e como medir",        platform: "linkedin",  status: "agendado",  date: "2026-03-24", type: "feed" },
  { id: "13", title: "Cores e emoções: psicologia do branding",  platform: "instagram", status: "agendado",  date: "2026-03-25", type: "carrossel" },
  { id: "14", title: "NucleoTCM: bastidores de um projeto real", platform: "instagram", status: "agendado",  date: "2026-03-26", type: "reels" },
  { id: "15", title: "Como precificar design de identidade",     platform: "tiktok",    status: "agendado",  date: "2026-03-27", type: "shorts" },
  { id: "16", title: "Brandbook: o que precisa ter",             platform: "instagram", status: "agendado",  date: "2026-03-28", type: "carrossel" },
  { id: "17", title: "Shorts: grid do Instagram em 2026",        platform: "tiktok",    status: "agendado",  date: "2026-03-29", type: "shorts" },
  { id: "18", title: "NucleoTCM recap: março 2026",              platform: "instagram", status: "agendado",  date: "2026-02-28", type: "feed" },
  { id: "19", title: "Guia de paleta de cores 2026",             platform: "instagram", status: "publicado", date: "2026-03-01", type: "carrossel" },
  { id: "20", title: "Brand voice: como definir",                platform: "linkedin",  status: "publicado", date: "2026-03-02", type: "feed" },
  { id: "21", title: "Tutorial: tipografia no Canva",            platform: "tiktok",    status: "publicado", date: "2026-03-04", type: "shorts" },
  { id: "22", title: "Por que logos minimalistas vendem",        platform: "instagram", status: "publicado", date: "2026-03-06", type: "reels" },
  { id: "23", title: "Case: Farmácia São João rebrand",         platform: "instagram", status: "publicado", date: "2026-03-09", type: "carrossel" },
  { id: "24", title: "5 princípios do design persuasivo",       platform: "youtube",   status: "publicado", date: "2026-03-11", type: "video" },
  { id: "25", title: "Thread: branding para MEI",               platform: "linkedin",  status: "publicado", date: "2026-03-13", type: "feed" },
  { id: "26", title: "Cor do ano 2026: como usar na marca",     platform: "instagram", status: "publicado", date: "2026-03-14", type: "feed" },
  { id: "27", title: "Reels: unboxing de brand book",           platform: "instagram", status: "publicado", date: "2026-03-16", type: "reels" },
  { id: "28", title: "Shorts: erro fatal no logotipo",          platform: "tiktok",    status: "publicado", date: "2026-03-17", type: "shorts" },
  { id: "29", title: "Estratégia de conteúdo para Q2",         platform: "linkedin",  status: "agendado",  date: "2026-03-30", type: "feed" },
  { id: "30", title: "Webinar: branding com IA",                platform: "youtube",   status: "agendado",  date: "2026-03-31", type: "video" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const PLATFORM_META: Record<Platform, { label: string; color: string; icon: React.ReactNode }> = {
  instagram: { label: "Instagram", color: "text-pink-400",   icon: <Instagram className="w-3.5 h-3.5" /> },
  youtube:   { label: "YouTube",   color: "text-red-400",    icon: <Youtube   className="w-3.5 h-3.5" /> },
  tiktok:    { label: "TikTok",    color: "text-cyan-400",   icon: <Music2    className="w-3.5 h-3.5" /> },
  linkedin:  { label: "LinkedIn",  color: "text-blue-400",   icon: <Linkedin  className="w-3.5 h-3.5" /> },
};

const STATUS_META: Record<Status, { label: string; color: string; icon: React.ReactNode }> = {
  publicado: { label: "Publicado", color: "text-green-400", icon: <CheckCircle2 className="w-3 h-3" /> },
  agendado:  { label: "Agendado",  color: "text-blue-400",  icon: <Clock        className="w-3 h-3" /> },
  rascunho:  { label: "Rascunho",  color: "text-yellow-400",icon: <Clock        className="w-3 h-3" /> },
};

const TYPE_LABELS: Record<PostType, string> = {
  feed:      "Feed",
  reels:     "Reels",
  carrossel: "Carrossel",
  video:     "Vídeo",
  shorts:    "Shorts",
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const MONTH_NAMES = [
  "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
  "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro",
];

const DAY_NAMES = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];

// ─── Sub-components ───────────────────────────────────────────────────────────
function PlatformBadge({ platform }: { platform: Platform }) {
  const meta = PLATFORM_META[platform];
  return (
    <span className={`flex items-center gap-1 ${meta.color} text-[10px] font-medium`}>
      {meta.icon}
      {meta.label}
    </span>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const meta = STATUS_META[status];
  return (
    <span className={`flex items-center gap-1 ${meta.color} text-[10px] font-medium`}>
      {meta.icon}
      {meta.label}
    </span>
  );
}

function PostDot({ platform }: { platform: Platform }) {
  const colors: Record<Platform, string> = {
    instagram: "bg-pink-400",
    youtube:   "bg-red-400",
    tiktok:    "bg-cyan-400",
    linkedin:  "bg-blue-400",
  };
  return <span className={`inline-block w-1.5 h-1.5 rounded-full ${colors[platform]}`} />;
}

// ─── DayDetail Panel ──────────────────────────────────────────────────────────
function DayDetail({ day, posts, onClose }: { day: number; posts: Post[]; onClose: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card px-5 py-5 ring-1 ring-white/[0.07] flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">
          {day} de {MONTH_NAMES[2]} de 2026
        </span>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/[0.06] text-muted-foreground"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {posts.length === 0 ? (
        <p className="text-xs text-muted-foreground/50 py-4 text-center">Nenhum post neste dia.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] px-4 py-3 flex flex-col gap-2"
            >
              <p className="text-xs font-medium leading-snug">{post.title}</p>
              <div className="flex items-center gap-3 flex-wrap">
                <PlatformBadge platform={post.platform} />
                <StatusBadge status={post.status} />
                <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                  {TYPE_LABELS[post.type]}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function CalendarioPage() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(2); // March = 2
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [filter, setFilter] = useState<Platform | "all">("all");

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const monthPosts = POSTS.filter((p) => {
    const [y, m] = p.date.split("-").map(Number);
    return y === currentYear && m - 1 === currentMonth;
  });

  const publishedCount = monthPosts.filter((p) => p.status === "publicado").length;
  const scheduledCount = monthPosts.filter((p) => p.status === "agendado").length;

  const filteredPosts = filter === "all" ? monthPosts : monthPosts.filter((p) => p.platform === filter);

  function getPostsForDay(day: number) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return filteredPosts.filter((p) => p.date === dateStr);
  }

  function prevMonth() {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
    setSelectedDay(null);
  }

  function nextMonth() {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
    setSelectedDay(null);
  }

  const FILTERS: { value: Platform | "all"; label: string }[] = [
    { value: "all",       label: "Todos" },
    { value: "instagram", label: "Instagram" },
    { value: "youtube",   label: "YouTube" },
    { value: "tiktok",    label: "TikTok" },
    { value: "linkedin",  label: "LinkedIn" },
  ];

  return (
    <div className="p-8 gap-6 flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-muted-foreground" />
            <h1 className="text-xl font-semibold tracking-tight leading-none">Calendário de Conteúdo</h1>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-1">Planejamento e acompanhamento de publicações</p>
        </div>
        {/* Month navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/[0.06] text-muted-foreground border border-white/[0.08]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium w-36 text-center">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </span>
          <button
            onClick={nextMonth}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/[0.06] text-muted-foreground border border-white/[0.08]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-card px-5 py-4 ring-1 ring-white/[0.07] border-l-2 border-l-primary flex flex-col gap-1">
          <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Total em Março</p>
          <p className="text-3xl font-bold tabular-nums leading-none text-foreground">{monthPosts.length}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">publicações</p>
        </div>
        <div className="rounded-xl border border-border bg-card px-5 py-4 ring-1 ring-white/[0.07] border-l-2 border-l-green-400 flex flex-col gap-1">
          <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Publicados</p>
          <p className="text-3xl font-bold tabular-nums leading-none text-green-400">{publishedCount}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">no mês</p>
        </div>
        <div className="rounded-xl border border-border bg-card px-5 py-4 ring-1 ring-white/[0.07] border-l-2 border-l-blue-400 flex flex-col gap-1">
          <p className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Agendados</p>
          <p className="text-3xl font-bold tabular-nums leading-none text-blue-400">{scheduledCount}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">no mês</p>
        </div>
      </div>

      {/* Platform Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => { setFilter(f.value); setSelectedDay(null); }}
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

      {/* Calendar Grid + Detail Panel */}
      <div className="flex gap-6 flex-1 items-start">
        {/* Calendar */}
        <div className="rounded-xl border border-border bg-card px-5 py-5 ring-1 ring-white/[0.07] flex-1">
          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAY_NAMES.map((d) => (
              <div key={d} className="text-center text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/50 py-1.5">
                {d}
              </div>
            ))}
          </div>
          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for first day offset */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {/* Day cells */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayPosts = getPostsForDay(day);
              const isSelected = selectedDay === day;
              const isToday = currentYear === 2026 && currentMonth === 2 && day === 20;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  className={`
                    relative rounded-lg p-1.5 min-h-[56px] flex flex-col items-start gap-1 text-left transition-colors
                    ${isSelected ? "bg-white/[0.08] ring-1 ring-white/[0.15]" : "hover:bg-white/[0.04]"}
                  `}
                >
                  <span className={`text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full leading-none
                    ${isToday ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
                  `}>
                    {day}
                  </span>
                  <div className="flex flex-wrap gap-0.5">
                    {dayPosts.slice(0, 4).map((p) => (
                      <PostDot key={p.id} platform={p.platform} />
                    ))}
                    {dayPosts.length > 4 && (
                      <span className="text-[9px] text-muted-foreground/50">+{dayPosts.length - 4}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Detail Panel */}
        {selectedDay !== null && (
          <div className="w-80 flex-shrink-0">
            <DayDetail
              day={selectedDay}
              posts={getPostsForDay(selectedDay)}
              onClose={() => setSelectedDay(null)}
            />
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50 font-semibold">Plataformas</span>
        {(Object.entries(PLATFORM_META) as [Platform, typeof PLATFORM_META[Platform]][]).map(([key, meta]) => (
          <span key={key} className={`flex items-center gap-1.5 text-[10px] ${meta.color}`}>
            {meta.icon}
            {meta.label}
          </span>
        ))}
      </div>
    </div>
  );
}
