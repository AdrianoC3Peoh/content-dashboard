"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Instagram,
  BarChart2,
  CalendarDays,
  Users,
  Newspaper,
  Zap,
  Settings2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const accountItems = [
  { label: "Configurações", shortLabel: "Config", href: "/configuracoes", icon: Settings2 },
];

const navItems = [
  { label: "Instagram",    shortLabel: "Instagram",    href: "/instagram",    icon: Instagram   },
  { label: "Analytics",   shortLabel: "Analytics",    href: "/analytics",    icon: BarChart2   },
  { label: "Calendário",  shortLabel: "Calendário",   href: "/calendario",   icon: CalendarDays },
  { label: "Concorrentes",shortLabel: "Concorrentes", href: "/concorrentes", icon: Users       },
  { label: "Notícias",    shortLabel: "Notícias",     href: "/noticias",     icon: Newspaper   },
];

const SECTION_LABELS: Record<string, string> = {
  "/instagram":    "Gestor de Instagram",
  "/analytics":    "Analytics",
  "/calendario":   "Calendário de Conteúdo",
  "/concorrentes": "Rastreador de Concorrentes",
  "/noticias":     "Consolidador de Notícias",
};

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 h-full flex flex-col border-r border-white/[0.06] bg-[#0c0c0f]">

      {/* ── Brand ───────────────────────────────────────────── */}
      <div className="h-[60px] flex items-center px-5 gap-3">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center shrink-0">
          <Zap className="w-3.5 h-3.5 text-white fill-white" />
        </div>
        <div className="flex flex-col leading-none gap-0.5">
          <span className="text-[13px] font-semibold tracking-tight text-foreground">
            Content Hub
          </span>
          <span className="text-[10px] font-medium text-muted-foreground/70 tracking-wide uppercase">
            NucleoTCM
          </span>
        </div>
      </div>

      {/* Subtle divider */}
      <div className="mx-4 h-px bg-white/[0.04]" />

      {/* ── Navigation ──────────────────────────────────────── */}
      <nav className="flex-1 px-3 pt-4 pb-2 flex flex-col gap-0.5">

        {/* CONTA section */}
        <p className="text-[9px] font-semibold tracking-widest text-muted-foreground/30 uppercase px-3 pb-1.5">
          Conta
        </p>
        {accountItems.map((item) => {
          const Icon   = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-[9px] rounded-xl text-[13px] font-medium transition-all",
                active
                  ? "text-foreground bg-gradient-to-r from-primary/[0.18] via-primary/[0.06] to-transparent"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary" />
              )}
              <Icon
                className={cn(
                  "w-4 h-4 shrink-0 transition-colors",
                  active ? "text-primary" : "text-muted-foreground/60 group-hover:text-muted-foreground"
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        <Separator className="my-2 opacity-10" />

        {/* CONTEÚDO section */}
        <p className="mt-3 text-[9px] font-semibold tracking-widest text-muted-foreground/30 uppercase px-3 pb-1.5">
          Conteúdo
        </p>

        {navItems.map((item) => {
          const Icon   = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-[9px] rounded-xl text-[13px] font-medium transition-all",
                active
                  ? "text-foreground bg-gradient-to-r from-primary/[0.18] via-primary/[0.06] to-transparent"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary" />
              )}
              <Icon
                className={cn(
                  "w-4 h-4 shrink-0 transition-colors",
                  active ? "text-primary" : "text-muted-foreground/60 group-hover:text-muted-foreground"
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* ── Footer ──────────────────────────────────────────── */}
      <div className="px-4 py-4 border-t border-white/[0.04]">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary/40 to-violet-500/40 flex items-center justify-center shrink-0">
            <span className="text-[9px] font-bold text-primary">P</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-foreground/80 truncate">Peó</p>
            <p className="text-[10px] text-muted-foreground/50 truncate">NucleoTCM</p>
          </div>
          <span className="text-[9px] text-muted-foreground/30 shrink-0">v0.1</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
