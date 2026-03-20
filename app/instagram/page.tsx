"use client"

import { useState } from "react"
import {
  Instagram, Plus, Calendar, FileText, Lightbulb, CheckCircle2,
  MoreHorizontal, Pencil, Trash2, Heart, MessageCircle, Image, Film, Grid3x3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import {
  Card, CardContent, CardFooter, CardHeader, CardTitle,
} from "@/components/ui/card"
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/tabs"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog"

// ─── Types ───────────────────────────────────────────────────────────────────

type Status = "agendado" | "rascunho" | "publicado" | "ideia"
type PostType = "feed" | "reels" | "carrossel" | "stories"

interface Post {
  id: string
  title: string
  caption: string
  status: Status
  type: PostType
  date?: string
  likes?: number
  comments?: number
}

// ─── Metadata maps ───────────────────────────────────────────────────────────

const STATUS_META: Record<Status, {
  label: string
  color: string
  pillColor: string
  icon: React.ReactNode
}> = {
  agendado: {
    label: "Agendado",
    color: "text-blue-400",
    pillColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    icon: <Calendar className="w-3 h-3" />,
  },
  rascunho: {
    label: "Rascunho",
    color: "text-muted-foreground",
    pillColor: "border-white/[0.08] text-muted-foreground",
    icon: <FileText className="w-3 h-3" />,
  },
  publicado: {
    label: "Publicado",
    color: "text-emerald-400",
    pillColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: <CheckCircle2 className="w-3 h-3" />,
  },
  ideia: {
    label: "Ideia",
    color: "text-amber-400",
    pillColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    icon: <Lightbulb className="w-3 h-3" />,
  },
}

const TYPE_META: Record<PostType, {
  label: string
  icon: React.ReactNode
}> = {
  feed: { label: "Feed", icon: <Image className="w-3.5 h-3.5" /> },
  reels: { label: "Reels", icon: <Film className="w-3.5 h-3.5" /> },
  carrossel: { label: "Carrossel", icon: <Grid3x3 className="w-3.5 h-3.5" /> },
  stories: { label: "Stories", icon: <Image className="w-3.5 h-3.5" /> },
}


// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_POSTS: Post[] = [
  // Agendado — 5 posts
  {
    id: "a1",
    title: "Identidade visual NucleoTCM",
    caption: "O processo de criação da identidade visual da NucleoTCM começa muito antes do primeiro traço. Vem entender como pensamos cada detalhe. #branding #design",
    status: "agendado",
    type: "carrossel",
    date: "22 mar",
  },
  {
    id: "a2",
    title: "3 erros de tipografia",
    caption: "Tipografia faz ou quebra um projeto. Aqui estão os 3 erros que mais vejo em identidades visuais — e como corrigi-los. #tipografia #design",
    status: "agendado",
    type: "feed",
    date: "25 mar",
  },
  {
    id: "a3",
    title: "Bastidores — Case Adamá",
    caption: "Por trás de cada entrega existe um processo. Abrindo os bastidores do case Adamá: naming, símbolo e paleta em construção. #making #branding",
    status: "agendado",
    type: "reels",
    date: "27 mar",
  },
  {
    id: "a4",
    title: "Tom de voz da marca",
    caption: "Sua marca tem um visual impecável — mas como ela fala? Tom de voz é o que diferencia marcas esquecíveis de marcas memoráveis. #copywriting #branding",
    status: "agendado",
    type: "carrossel",
    date: "29 mar",
  },
  {
    id: "a5",
    title: "Cores e emoção",
    caption: "Cada cor carrega uma história. Descubra como usamos psicologia das cores na construção de marcas para negócios de impacto. #cores #design",
    status: "agendado",
    type: "feed",
    date: "2 abr",
  },
  // Rascunho — 4 posts
  {
    id: "r1",
    title: "Naming: o nome que vende",
    caption: "Um bom nome é o primeiro passo de uma estratégia de marca. Mas o que torna um nome realmente poderoso? [em desenvolvimento]",
    status: "rascunho",
    type: "carrossel",
  },
  {
    id: "r2",
    title: "Case EAA — identidade visual",
    caption: "A EAA precisava de uma identidade que traduzisse rigor técnico e sensibilidade humana. Rascunho do post de apresentação do case.",
    status: "rascunho",
    type: "feed",
  },
  {
    id: "r3",
    title: "Design thinking na prática",
    caption: "Como aplicamos design thinking no nosso processo criativo — da imersão ao protótipo. Estrutura do carrossel ainda sendo definida.",
    status: "rascunho",
    type: "reels",
  },
  {
    id: "r4",
    title: "Rebranding: quando vale a pena?",
    caption: "Nem toda marca precisa de um rebranding — mas algumas definitivamente precisam. Critérios para tomar essa decisão com segurança.",
    status: "rascunho",
    type: "carrossel",
  },
  // Publicado — 5 posts
  {
    id: "p1",
    title: "Case Sancta CBD",
    caption: "A Sancta queria uma marca que traduzisse calma, ciência e natureza. Aqui está o processo completo — do briefing ao resultado final. #branding #NucleoTCM",
    status: "publicado",
    type: "carrossel",
    date: "15 mar",
    likes: 487,
    comments: 73,
  },
  {
    id: "p2",
    title: "O que é design estratégico?",
    caption: "Design não é só estética — é ferramenta de posicionamento. Exploramos como o design estratégico transforma negócios. #design #estrategia",
    status: "publicado",
    type: "feed",
    date: "12 mar",
    likes: 312,
    comments: 48,
  },
  {
    id: "p3",
    title: "5 marcas que admiramos",
    caption: "Referências que inspiram nosso trabalho diariamente. Cada uma dessas marcas conta uma história com maestria visual. #referencias #branding",
    status: "publicado",
    type: "carrossel",
    date: "9 mar",
    likes: 241,
    comments: 33,
  },
  {
    id: "p4",
    title: "Símbolo vs. Logotipo",
    caption: "Qual a diferença entre símbolo e logotipo — e quando usar cada um? Um dos temas mais mal entendidos no mundo do design. #logo #design",
    status: "publicado",
    type: "feed",
    date: "5 mar",
    likes: 198,
    comments: 27,
  },
  {
    id: "p5",
    title: "Grid e harmonia visual",
    caption: "O grid é a estrutura invisível que sustenta tudo. Sem ele, o design desmorona. Com ele, tudo respira com elegância. #tipografia #layout",
    status: "publicado",
    type: "reels",
    date: "1 mar",
    likes: 175,
    comments: 19,
  },
  // Ideia — 4 posts
  {
    id: "i1",
    title: "Série: Marcas brasileiras icônicas",
    caption: "Ideia para série de posts analisando o DNA visual de marcas brasileiras que construíram legado. Brainstorm inicial.",
    status: "ideia",
    type: "carrossel",
  },
  {
    id: "i2",
    title: "Behind the brand — NucleoTCM",
    caption: "Post de apresentação profunda da NucleoTCM: história, método, manifesto. Formato longo, alta densidade de valor.",
    status: "ideia",
    type: "feed",
  },
  {
    id: "i3",
    title: "Reels: processo de naming ao vivo",
    caption: "Gravar um reels mostrando ao vivo o processo de naming — de briefing ao nome final, em tempo real.",
    status: "ideia",
    type: "reels",
  },
  {
    id: "i4",
    title: "Paleta de cores para o mês",
    caption: "Curadoria mensal de paletas de cores tendência — com contexto de uso e marcas que as representam bem.",
    status: "ideia",
    type: "stories",
  },
]

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  color,
}: {
  label: string
  value: number
  color: string
}) {
  return (
    <div className={`rounded-xl border border-border bg-card px-5 py-5 ring-1 ring-white/[0.07] border-l-2 ${color} flex flex-col gap-2`}>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60">{label}</span>
      <span className="text-3xl font-bold tabular-nums leading-none">{value}</span>
    </div>
  )
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] flex items-center justify-center py-12 text-sm text-muted-foreground/50">
      {label}
    </div>
  )
}

function NewPostDialog({
  open,
  onOpenChange,
  onSave,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  onSave: (post: Omit<Post, "id">) => void
}) {
  const [title, setTitle] = useState("")
  const [caption, setCaption] = useState("")
  const [status, setStatus] = useState<Status>("rascunho")
  const [type, setType] = useState<PostType>("feed")
  const [date, setDate] = useState("")

  function handleSave() {
    if (!title.trim()) return
    onSave({ title, caption, status, type, date: date || undefined })
    setTitle(""); setCaption(""); setStatus("rascunho"); setType("feed"); setDate("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-sm font-medium">Novo post</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Título</label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Título do post"
              className="h-9 rounded-lg border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-colors focus:border-ring"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Caption</label>
            <Textarea
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder="Texto do post..."
              rows={4}
              className="rounded-lg border border-input bg-input/30 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-ring resize-none"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Status</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as Status)}
                className="h-9 w-full rounded-lg border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-colors focus:border-ring"
              >
                <option value="rascunho">Rascunho</option>
                <option value="ideia">Ideia</option>
                <option value="agendado">Agendado</option>
                <option value="publicado">Publicado</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Tipo</label>
              <select
                value={type}
                onChange={e => setType(e.target.value as PostType)}
                className="h-9 w-full rounded-lg border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-colors focus:border-ring"
              >
                <option value="feed">Feed</option>
                <option value="carrossel">Carrossel</option>
                <option value="reels">Reels</option>
                <option value="stories">Stories</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground/60">Data de publicação</label>
            <Input
              value={date}
              onChange={e => setDate(e.target.value)}
              placeholder="ex: 22 mar"
              className="h-9 rounded-lg border border-input bg-input/30 px-3 text-sm text-foreground outline-none transition-colors focus:border-ring"
            />
          </div>
        </div>
        <DialogFooter className="mt-1">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleSave} className="gap-1.5">
            <Plus className="w-4 h-4" /> Salvar post
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function PostCard({
  post,
  onDelete,
}: {
  post: Post
  onDelete: (id: string) => void
}) {
  const sm = STATUS_META[post.status]
  const tm = TYPE_META[post.type]

  return (
    <Card className="rounded-xl border border-border bg-card ring-1 ring-white/[0.07] flex flex-col">
      <CardHeader className="px-5 py-5 pb-3 flex flex-row items-start justify-between gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <CardTitle className="text-sm font-medium leading-snug truncate">{post.title}</CardTitle>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium ${sm.pillColor}`}>
              {sm.icon} {sm.label}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground/50">
              {tm.icon} {tm.label}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(post.id)}
          className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-destructive/10 hover:text-destructive text-muted-foreground/40 shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </CardHeader>
      <CardContent className="px-5 pb-3 flex-1">
        <p className="text-xs text-muted-foreground/60 leading-relaxed line-clamp-3">{post.caption}</p>
      </CardContent>
      <CardFooter className="px-5 py-3 pt-0 flex items-center justify-between">
        {post.date ? (
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground/50">
            <Calendar className="w-3 h-3" /> {post.date}
          </span>
        ) : (
          <span />
        )}
        {post.status === "publicado" && post.likes !== undefined && post.comments !== undefined && (
          <span className="flex items-center gap-2 text-[11px] text-muted-foreground/60">
            <Heart className="w-3 h-3" /> {post.likes}
            <span className="text-muted-foreground/30">·</span>
            <MessageCircle className="w-3 h-3" /> {post.comments}
          </span>
        )}
      </CardFooter>
    </Card>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function InstagramPage() {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<Status | "todos">("todos")

  const counts: Record<Status, number> = {
    agendado: posts.filter(p => p.status === "agendado").length,
    rascunho: posts.filter(p => p.status === "rascunho").length,
    publicado: posts.filter(p => p.status === "publicado").length,
    ideia: posts.filter(p => p.status === "ideia").length,
  }

  const filtered = activeTab === "todos"
    ? posts
    : posts.filter(p => p.status === activeTab)

  function handleAdd(data: Omit<Post, "id">) {
    setPosts(prev => [{ id: crypto.randomUUID(), ...data }, ...prev])
  }

  function handleDelete(id: string) {
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="p-8 gap-6 flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Instagram className="w-5 h-5 text-pink-400" />
            <h1 className="text-xl font-semibold tracking-tight leading-none">Instagram</h1>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-1">Gerencie posts, rascunhos e ideias</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-1.5">
          <Plus className="w-4 h-4" /> Novo post
        </Button>
      </div>

      <Separator className="opacity-20" />

      {/* KPI row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Agendados" value={counts.agendado} color="border-l-blue-400" />
        <StatCard label="Rascunhos" value={counts.rascunho} color="border-l-border" />
        <StatCard label="Publicados" value={counts.publicado} color="border-l-emerald-400" />
        <StatCard label="Ideias" value={counts.ideia} color="border-l-amber-400" />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {(["todos", "agendado", "rascunho", "publicado", "ideia"] as const).map(tab => {
          const isAll = tab === "todos"
          const isActive = activeTab === tab
          const sm = isAll ? null : STATUS_META[tab]
          const activeColored = !isAll && isActive
          const activeColorMap: Record<Status, string> = {
            agendado: "text-blue-400 bg-blue-400/10 border-blue-400/20",
            rascunho: "border-white/[0.08] text-muted-foreground",
            publicado: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
            ideia: "text-amber-400 bg-amber-400/10 border-amber-400/20",
          }
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                isAll && isActive
                  ? "bg-foreground text-background border-transparent rounded-lg px-3.5 py-1.5 text-xs font-medium"
                  : activeColored
                  ? `inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium border ${activeColorMap[tab as Status]}`
                  : "border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-white/[0.15] rounded-lg px-3.5 py-1.5 text-xs font-medium border"
              }
            >
              {isAll ? "Todos" : STATUS_META[tab as Status].label}
              <span className="ml-1 opacity-60">
                {isAll ? posts.length : counts[tab as Status]}
              </span>
            </button>
          )
        })}
      </div>

      {/* Posts grid */}
      {filtered.length === 0 ? (
        <EmptyState label="Nenhum post nesta categoria" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(post => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <NewPostDialog open={dialogOpen} onOpenChange={setDialogOpen} onSave={handleAdd} />
    </div>
  )
}
