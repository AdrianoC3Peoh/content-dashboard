"use client"

import { useState, useEffect } from "react"
import {
  Settings2, Info, Palette, TrendingUp, Briefcase,
  PenLine, Cpu, Sparkles, Check, Save, Instagram, LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const segments = [
  { id: "branding",   label: "Branding & Design",   description: "Identidade visual, tipografia, cores", icon: Palette },
  { id: "marketing",  label: "Marketing Digital",    description: "Performance, mídia paga, funis",       icon: TrendingUp },
  { id: "negocios",   label: "Negócios & Agência",   description: "Gestão, precificação, crescimento",    icon: Briefcase },
  { id: "conteudo",   label: "Criação de Conteúdo",  description: "Roteiros, storytelling, formatos",     icon: PenLine },
  { id: "ia",         label: "IA & Ferramentas",     description: "Automação, prompts, produtividade",    icon: Cpu },
  { id: "tendencias", label: "Tendências & Cultura", description: "Comportamento, inovação, mercado",     icon: Sparkles },
]

interface ConnectionStatus {
  connected: boolean
  username?: string
  userId?: string
}

export default function ConfiguracoesPage() {
  const [config, setConfig] = useState({
    handle: "",
    segment: "branding",
    name: "Peó",
    company: "NucleoTCM",
  })
  const [saved, setSaved] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus | null>(null)
  const [disconnecting, setDisconnecting] = useState(false)

  useEffect(() => {
    // Load localStorage config
    const raw = localStorage.getItem("content-hub-config")
    if (raw) {
      try { setConfig(prev => ({ ...prev, ...JSON.parse(raw) })) } catch {}
    }

    // Check OAuth connection status
    fetch("/api/instagram/status")
      .then(r => r.json())
      .then(d => setConnectionStatus(d))
      .catch(() => setConnectionStatus({ connected: false }))

    // Handle OAuth callback result from URL params
    const params = new URLSearchParams(window.location.search)
    if (params.get("connected") === "true" || params.get("error")) {
      window.history.replaceState({}, "", "/configuracoes")
    }
  }, [])

  function handleSave() {
    localStorage.setItem("content-hub-config", JSON.stringify(config))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  async function handleDisconnect() {
    setDisconnecting(true)
    await fetch("/api/auth/instagram/disconnect", { method: "POST" })
    setConnectionStatus({ connected: false })
    setDisconnecting(false)
  }

  return (
    <div className="p-8 gap-6 flex flex-col flex-1 max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <Settings2 className="w-5 h-5 text-muted-foreground/60" />
        <div>
          <h1 className="text-xl font-semibold tracking-tight leading-none">Configurações</h1>
          <p className="text-xs text-muted-foreground/60 mt-1">Conta, segmento e preferências do dashboard</p>
        </div>
      </div>

      <Separator className="opacity-20" />

      {/* ── Section 1 — Conta Instagram ── */}
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-semibold">Conta Instagram</p>
          <p className="text-xs text-muted-foreground/60 mt-0.5">Conecte sua conta para ativar dados reais</p>
        </div>

        {connectionStatus?.connected ? (
          /* ── Connected state ── */
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0">
                <Instagram className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">@{connectionStatus.username}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                  <span className="text-xs text-emerald-400 font-medium">Conectado via Meta</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleDisconnect}
              disabled={disconnecting}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border border-white/[0.08] text-muted-foreground hover:border-red-400/30 hover:text-red-400 hover:bg-red-400/[0.06] transition-colors disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              {disconnecting ? "Desconectando..." : "Desconectar"}
            </button>
          </div>
        ) : (
          /* ── Disconnected state ── */
          <div className="flex flex-col gap-3">
            {/* Manual handle input */}
            <div className="flex flex-col gap-2">
              <Input
                placeholder="@username (opcional)"
                value={config.handle ? `@${config.handle}` : ""}
                onChange={(e) => {
                  const val = e.target.value.replace(/^@/, "")
                  setConfig(prev => ({ ...prev, handle: val }))
                }}
              />
              <p className="text-[11px] text-muted-foreground/40">
                Insira o handle para identificação visual. Para dados reais, conecte via OAuth abaixo.
              </p>
            </div>

            {/* OAuth connect button */}
            <a
              href="/api/auth/instagram"
              className="flex items-center justify-center gap-2 w-full h-9 rounded-lg bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white text-sm font-medium transition-all shadow-lg shadow-pink-900/20"
            >
              <Instagram className="w-4 h-4" />
              Conectar com Instagram
            </a>

            {/* Info card */}
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/[0.06] px-4 py-3 flex gap-3 items-start">
              <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <div className="flex flex-col gap-1.5">
                <p className="text-xs text-blue-200/80 leading-relaxed">
                  Requer conta Instagram Business ou Criador vinculada a uma Página do Facebook. Configure{" "}
                  <code className="bg-white/[0.08] px-1 py-0.5 rounded text-[11px] font-mono">INSTAGRAM_APP_ID</code>{" "}
                  e{" "}
                  <code className="bg-white/[0.08] px-1 py-0.5 rounded text-[11px] font-mono">INSTAGRAM_APP_SECRET</code>{" "}
                  no arquivo <code className="bg-white/[0.08] px-1 py-0.5 rounded text-[11px] font-mono">.env.local</code> antes de conectar.
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <a
                    href="https://developers.facebook.com/apps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Criar app no Meta for Developers →
                  </a>
                  <a
                    href="/INSTAGRAM_SETUP.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Ver guia completo →
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Separator className="opacity-20" />

      {/* ── Section 2 — Segmento de Conteúdo ── */}
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-semibold">Segmento de Conteúdo</p>
          <p className="text-xs text-muted-foreground/60 mt-0.5">Define quais tópicos de notícias serão priorizados</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {segments.map(({ id, label, description, icon: Icon }) => {
            const isSelected = config.segment === id
            return (
              <div
                key={id}
                onClick={() => setConfig(prev => ({ ...prev, segment: id }))}
                className={`relative rounded-xl border px-4 py-4 cursor-pointer transition-all flex flex-col gap-2 ${
                  isSelected
                    ? "border-primary bg-primary/[0.08] ring-1 ring-primary/30"
                    : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.04]"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center mb-1 ${
                    isSelected ? "bg-primary/15 text-primary" : "bg-white/[0.05] text-muted-foreground/60"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <p className={`text-sm font-semibold ${isSelected ? "text-foreground" : "text-muted-foreground/80"}`}>
                  {label}
                </p>
                <p className="text-xs text-muted-foreground/50 leading-snug mt-0.5">{description}</p>
              </div>
            )
          })}
        </div>
      </div>

      <Separator className="opacity-20" />

      {/* ── Section 3 — Perfil ── */}
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-semibold">Perfil</p>
        </div>
        <div className="flex gap-3">
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Nome</label>
            <Input
              placeholder="Seu nome"
              value={config.name}
              onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Empresa</label>
            <Input
              placeholder="Nome da empresa"
              value={config.company}
              onChange={(e) => setConfig(prev => ({ ...prev, company: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* ── Save button ── */}
      <Button
        onClick={handleSave}
        className={`w-full gap-2 ${saved ? "bg-emerald-600 hover:bg-emerald-600" : ""}`}
      >
        {saved ? (
          <><Check className="w-4 h-4" /> Configurações salvas!</>
        ) : (
          <><Save className="w-4 h-4" /> Salvar configurações</>
        )}
      </Button>
    </div>
  )
}
