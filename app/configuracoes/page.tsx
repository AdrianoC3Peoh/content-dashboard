"use client"

import { useState, useEffect } from "react"
import {
  Settings2, Info, Palette, TrendingUp, Briefcase,
  PenLine, Cpu, Sparkles, Check, Save,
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

export default function ConfiguracoesPage() {
  const [config, setConfig] = useState({
    handle: "",
    segment: "branding",
    name: "Peó",
    company: "NucleoTCM",
  })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem("content-hub-config")
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setConfig((prev) => ({ ...prev, ...parsed }))
      } catch {}
    }
  }, [])

  function handleSave() {
    localStorage.setItem("content-hub-config", JSON.stringify(config))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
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

      {/* Section 1 — Conta Instagram */}
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-semibold">Conta Instagram</p>
        </div>

        <div className="flex flex-col gap-2">
          <Input
            placeholder="@username"
            value={config.handle ? `@${config.handle}` : ""}
            onChange={(e) => {
              const val = e.target.value.replace(/^@/, "")
              setConfig((prev) => ({ ...prev, handle: val }))
            }}
          />
          {/* Status row */}
          <div className="flex items-center gap-1.5 text-xs">
            {config.handle ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                <span className="text-foreground/80">@{config.handle}</span>
                <span className="text-muted-foreground/50">· Configurado manualmente</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-muted-foreground/30 inline-block" />
                <span className="text-muted-foreground/50">Nenhuma conta configurada</span>
              </>
            )}
          </div>
        </div>

        {/* Info card */}
        <div className="rounded-xl border border-blue-500/20 bg-blue-500/[0.06] px-4 py-3 flex gap-3 items-start">
          <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
          <div className="flex flex-col gap-1">
            <p className="text-xs text-blue-200/80 leading-relaxed">
              Para conectar dados reais, é necessário configurar a Instagram Graph API com um backend. Por enquanto, o dashboard usa dados de demonstração realistas.
            </p>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver documentação da Meta →
            </a>
          </div>
        </div>
      </div>

      <Separator className="opacity-20" />

      {/* Section 2 — Segmento de Conteúdo */}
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
                onClick={() => setConfig((prev) => ({ ...prev, segment: id }))}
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

      {/* Section 3 — Perfil */}
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-semibold">Perfil</p>
        </div>
        <div className="flex gap-3">
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-xs text-muted-foreground/60 font-medium">Nome</label>
            <Input
              placeholder="Seu nome"
              value={config.name}
              onChange={(e) => setConfig((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-xs text-muted-foreground/60 font-medium">Empresa</label>
            <Input
              placeholder="Nome da empresa"
              value={config.company}
              onChange={(e) => setConfig((prev) => ({ ...prev, company: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Save button */}
      <Button
        onClick={handleSave}
        className={`w-full gap-2 ${saved ? "bg-emerald-600 hover:bg-emerald-600" : ""}`}
      >
        {saved ? (
          <>
            <Check className="w-4 h-4" />
            Configurações salvas!
          </>
        ) : (
          <>
            <Save className="w-4 h-4" />
            Salvar configurações
          </>
        )}
      </Button>
    </div>
  )
}
