"use client";

import { useState, useMemo } from "react";
import {
  Newspaper,
  Search,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Rss,
  RefreshCw,
  Filter,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// ─── Types ────────────────────────────────────────────────────────────────────

type Topic = "ferramentas" | "pesquisa" | "negócios" | "criatividade" | "tendências";

interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  sourceUrl: string;
  publishedAt: string; // ISO date string
  topic: Topic;
  url: string;
  readTime: number; // minutes
}

// ─── Topic config ─────────────────────────────────────────────────────────────

const TOPIC: Record<Topic, { label: string; color: string; dot: string; border: string }> = {
  ferramentas:  { label: "Ferramentas",  color: "text-violet-400",  dot: "bg-violet-500",  border: "border-l-violet-500" },
  pesquisa:     { label: "Pesquisa",     color: "text-blue-400",    dot: "bg-blue-500",    border: "border-l-blue-500" },
  "negócios":   { label: "Negócios",     color: "text-amber-400",   dot: "bg-amber-500",   border: "border-l-amber-500" },
  criatividade: { label: "Criatividade", color: "text-pink-400",    dot: "bg-pink-500",    border: "border-l-pink-500" },
  tendências:   { label: "Tendências",   color: "text-teal-400",    dot: "bg-teal-500",    border: "border-l-teal-500" },
};

// ─── Topic filter config (includes bg for active state) ──────────────────────

const TOPIC_FILTER: Record<Topic, string> = {
  ferramentas:  "text-violet-400 bg-violet-400/10 border-violet-400/20",
  pesquisa:     "text-blue-400 bg-blue-400/10 border-blue-400/20",
  "negócios":   "text-amber-400 bg-amber-400/10 border-amber-400/20",
  criatividade: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  tendências:   "text-teal-400 bg-teal-400/10 border-teal-400/20",
};

// ─── Source config ────────────────────────────────────────────────────────────

const SOURCE_COLOR: Record<string, string> = {
  "Meio & Mensagem":   "bg-blue-600/20 text-blue-400",
  "AdWeek":            "bg-purple-600/20 text-purple-400",
  "Marketing Week":    "bg-orange-600/20 text-orange-400",
  "Think with Google": "bg-green-600/20 text-green-400",
  "HubSpot Blog":      "bg-red-600/20 text-red-400",
  "Proxxima":          "bg-teal-600/20 text-teal-400",
  "Campaign":          "bg-pink-600/20 text-pink-400",
  "ESPM":              "bg-yellow-600/20 text-yellow-400",
};

function sourceInitial(s: string) {
  return s.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

// ─── Mock RSS data ────────────────────────────────────────────────────────────

const NEWS: NewsItem[] = [
  {
    id: "1",
    headline: "IA generativa já responde por 15% das buscas por conteúdo de marketing no Brasil",
    summary: "Levantamento da Nielsen aponta que ferramentas como ChatGPT e Gemini estão sendo usadas diretamente como substituto de buscadores por profissionais de marketing em decisões de compra de mídia e pesquisa de mercado.",
    source: "Meio & Mensagem",
    sourceUrl: "https://www.meioemensagem.com.br",
    publishedAt: "2026-03-20T09:15:00",
    topic: "pesquisa",
    url: "#",
    readTime: 4,
  },
  {
    id: "2",
    headline: "Meta lança novos formatos de Reels para marcas com CTR 40% superior ao feed",
    summary: "A atualização inclui sobreposição de texto dinâmico e botões de CTA diretamente dentro do vídeo, sem interromper o fluxo do conteúdo. Testes beta com 200 marcas mostraram crescimento expressivo na taxa de conversão.",
    source: "AdWeek",
    sourceUrl: "https://www.adweek.com",
    publishedAt: "2026-03-20T08:00:00",
    topic: "ferramentas",
    url: "#",
    readTime: 3,
  },
  {
    id: "3",
    headline: "Branding emocional supera performance em retenção de clientes por 3 anos, diz estudo",
    summary: "Pesquisa conduzida pela FGV com 1.400 empresas brasileiras mostra que marcas com alto investimento em identidade emocional retêm clientes por períodos 2,8x maiores comparadas a marcas orientadas apenas por performance.",
    source: "ESPM",
    sourceUrl: "https://www.espm.br",
    publishedAt: "2026-03-19T14:30:00",
    topic: "pesquisa",
    url: "#",
    readTime: 6,
  },
  {
    id: "4",
    headline: "Cannes Lions 2026: as campanhas favoritas para o Grand Prix já têm nome",
    summary: "Especialistas do setor apontam as campanhas mais comentadas que chegam ao festival com força total: da campanha de conscientização da Dove à ação de guerrilha da Burger King no metrô de São Paulo.",
    source: "Campaign",
    sourceUrl: "https://www.campaignlive.co.uk",
    publishedAt: "2026-03-19T11:00:00",
    topic: "criatividade",
    url: "#",
    readTime: 5,
  },
  {
    id: "5",
    headline: "Google Analytics 5 chega com atribuição por IA e integração nativa com YouTube",
    summary: "A nova versão da plataforma de analytics do Google elimina a necessidade de configuração manual de funis e utiliza aprendizado de máquina para sugerir atribuições de conversão. Disponível em beta para contas Google Ads ativas.",
    source: "Think with Google",
    sourceUrl: "https://www.thinkwithgoogle.com",
    publishedAt: "2026-03-19T10:00:00",
    topic: "ferramentas",
    url: "#",
    readTime: 4,
  },
  {
    id: "6",
    headline: "Investimento em marketing de conteúdo cresce 28% no Brasil em 2025",
    summary: "Relatório anual da Content Marketing Institute Brasil mostra que empresas de médio porte lideraram o crescimento, com foco em vídeos curtos e newsletters. Orçamento médio para agências criativas subiu 18% no mesmo período.",
    source: "Meio & Mensagem",
    sourceUrl: "https://www.meioemensagem.com.br",
    publishedAt: "2026-03-18T16:00:00",
    topic: "negócios",
    url: "#",
    readTime: 5,
  },
  {
    id: "7",
    headline: "TikTok Shop chega ao Brasil: o que muda para marcas e criadores",
    summary: "A funcionalidade de compras nativas do TikTok foi liberada para contas empresariais brasileiras com mais de 10 mil seguidores. A novidade transforma vídeos em vitrines de produto sem redirecionar o usuário para sites externos.",
    source: "Proxxima",
    sourceUrl: "https://www.proxxima.com.br",
    publishedAt: "2026-03-18T13:30:00",
    topic: "ferramentas",
    url: "#",
    readTime: 3,
  },
  {
    id: "8",
    headline: "O fim do cookie de terceiros e o que isso muda na compra de mídia digital",
    summary: "Com a descontinuação definitiva do cookie third-party no Chrome, agências e anunciantes precisam migrar para soluções de first-party data. Especialistas debatem as implicações para o planejamento de mídia em 2026 e além.",
    source: "Marketing Week",
    sourceUrl: "https://www.marketingweek.com",
    publishedAt: "2026-03-18T09:00:00",
    topic: "tendências",
    url: "#",
    readTime: 7,
  },
  {
    id: "9",
    headline: "HubSpot lança Suite de IA para automação de conteúdo e CRM preditivo",
    summary: "A nova Suite combina geração de textos, previsão de churn e segmentação automática de leads em uma interface unificada. Disponível para planos Professional e Enterprise a partir de abril de 2026.",
    source: "HubSpot Blog",
    sourceUrl: "https://blog.hubspot.com",
    publishedAt: "2026-03-17T17:00:00",
    topic: "ferramentas",
    url: "#",
    readTime: 4,
  },
  {
    id: "10",
    headline: "Gerações Z e Alpha preferem marcas com posicionamento claro em causas sociais",
    summary: "Pesquisa Kantar com 8.000 consumidores de 15 a 28 anos mostra que 74% deixariam de comprar de uma marca cujos valores não se alinhem com os seus. O estudo aponta que autenticidade supera ações pontuais de responsabilidade social.",
    source: "ESPM",
    sourceUrl: "https://www.espm.br",
    publishedAt: "2026-03-17T10:30:00",
    topic: "pesquisa",
    url: "#",
    readTime: 5,
  },
  {
    id: "11",
    headline: "Agências criativas brasileiras faturam R$ 4,2 bilhões em 2025, alta de 22%",
    summary: "O setor criativo nacional registrou crescimento acima da média global impulsionado por demanda em branding, produção audiovisual e estratégia de conteúdo digital. São Paulo concentra 61% do faturamento do setor.",
    source: "Meio & Mensagem",
    sourceUrl: "https://www.meioemensagem.com.br",
    publishedAt: "2026-03-16T14:00:00",
    topic: "negócios",
    url: "#",
    readTime: 4,
  },
  {
    id: "12",
    headline: "Criatividade como vantagem competitiva: lições de marcas que cresceram sem mídia paga",
    summary: "Cases de empresas como Nubank, Oatly e Glossier demonstram que consistência criativa e comunidade engajada podem substituir grandes investimentos em mídia paga. O segredo está na distinção visual e na voz de marca inconfundível.",
    source: "AdWeek",
    sourceUrl: "https://www.adweek.com",
    publishedAt: "2026-03-16T09:00:00",
    topic: "criatividade",
    url: "#",
    readTime: 6,
  },
  {
    id: "13",
    headline: "LinkedIn supera Instagram em engajamento B2B com conteúdo editorial longo",
    summary: "Dados do próprio LinkedIn mostram que artigos com mais de 1.500 palavras têm 3x mais compartilhamentos do que posts curtos na plataforma, invertendo a tendência dos últimos anos e indicando amadurecimento do público profissional.",
    source: "Marketing Week",
    sourceUrl: "https://www.marketingweek.com",
    publishedAt: "2026-03-15T11:00:00",
    topic: "tendências",
    url: "#",
    readTime: 4,
  },
  {
    id: "14",
    headline: "Automação de conteúdo com IA: guia prático para agências criativas",
    summary: "Passo a passo para implementar fluxos de geração de conteúdo com ferramentas como Claude, Midjourney e Runway sem perder a voz e a identidade da marca. Inclui templates e checklist de qualidade para aprovação humana.",
    source: "HubSpot Blog",
    sourceUrl: "https://blog.hubspot.com",
    publishedAt: "2026-03-15T09:00:00",
    topic: "ferramentas",
    url: "#",
    readTime: 8,
  },
  {
    id: "15",
    headline: "Rebranding da Americanas após crise: o que os dados de percepção indicam",
    summary: "Um ano após o processo de reestruturação, pesquisa de brand tracking mostra recuperação parcial do NPS e aumento de 12 pontos na confiança do consumidor. Analistas debatem se a nova identidade visual contribuiu para a virada.",
    source: "Proxxima",
    sourceUrl: "https://www.proxxima.com.br",
    publishedAt: "2026-03-14T15:00:00",
    topic: "negócios",
    url: "#",
    readTime: 5,
  },
  {
    id: "16",
    headline: "Pinterest revela que usuários brasileiros buscam 'aesthetic' como inspiração de marca 3x mais em 2026",
    summary: "Dados da plataforma mostram crescimento explosivo de buscas relacionadas a identidade visual e mood board por parte de empreendedores e designers brasileiros. A tendência aponta para a crescente importância da curadoria visual como ferramenta de branding.",
    source: "Proxxima",
    sourceUrl: "https://www.proxxima.com.br",
    publishedAt: "2026-03-20T07:30:00",
    topic: "tendências",
    url: "#",
    readTime: 3,
  },
  {
    id: "17",
    headline: "Adobe lança plugin de IA para geração de paletas de marca diretamente no Illustrator",
    summary: "O Adobe Brand Colors usa visão computacional para extrair cores dominantes de qualquer referência visual e gerar paletas acessíveis e harmônicas automaticamente. A ferramenta analisa contraste, temperatura e impacto emocional com base em pesquisas de psicologia das cores.",
    source: "AdWeek",
    sourceUrl: "https://www.adweek.com",
    publishedAt: "2026-03-19T16:00:00",
    topic: "ferramentas",
    url: "#",
    readTime: 4,
  },
  {
    id: "18",
    headline: "Pesquisa revela: 68% dos consumidores reconhecem marcas pelo estilo visual antes do nome",
    summary: "Estudo da USP com 3.200 participantes demonstra que a memória visual de marca é formada em menos de 200 milissegundos. Cores, formas e tipografia são os elementos com maior recall, na ordem. O estudo reforça a importância da consistência visual em todos os pontos de contato.",
    source: "ESPM",
    sourceUrl: "https://www.espm.br",
    publishedAt: "2026-03-18T11:00:00",
    topic: "pesquisa",
    url: "#",
    readTime: 6,
  },
  {
    id: "19",
    headline: "Micro-agências criativas crescem 41% no Brasil impulsionadas por demanda de startups",
    summary: "O modelo de agência boutique — com times enxutos e foco em nicho — ganha força à medida que startups buscam parceiros ágeis e especializados em branding e estratégia de conteúdo. Levantamento da ABComm aponta São Paulo, Florianópolis e Belo Horizonte como os principais polos.",
    source: "Meio & Mensagem",
    sourceUrl: "https://www.meioemensagem.com.br",
    publishedAt: "2026-03-17T14:00:00",
    topic: "negócios",
    url: "#",
    readTime: 5,
  },
  {
    id: "20",
    headline: "Como o motion design se tornou essencial para marcas no feed do Instagram em 2026",
    summary: "Com o aumento da velocidade de consumo de conteúdo, animações sutis de logotipo, transições de slide e vídeos curtos de identidade visual se tornaram diferenciadores estratégicos. Especialistas explicam como incorporar motion ao branding sem perder coerência visual.",
    source: "Campaign",
    sourceUrl: "https://www.campaignlive.co.uk",
    publishedAt: "2026-03-16T10:00:00",
    topic: "criatividade",
    url: "#",
    readTime: 5,
  },
  {
    id: "21",
    headline: "Notion AI e ClickUp Brain: qual ferramenta de IA ganhou a gestão de projetos criativos em 2026?",
    summary: "Comparativo detalhado entre as ferramentas de IA embarcadas nas duas maiores plataformas de gestão de projetos. O teste avaliou geração de briefings, sugestão de cronograma e automação de tarefas repetitivas em um fluxo de trabalho de agência criativa real.",
    source: "HubSpot Blog",
    sourceUrl: "https://blog.hubspot.com",
    publishedAt: "2026-03-15T08:00:00",
    topic: "ferramentas",
    url: "#",
    readTime: 7,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3_600_000);
  const d = Math.floor(diff / 86_400_000);
  if (h < 1)  return "Agora mesmo";
  if (h < 24) return `${h}h atrás`;
  if (d < 7)  return `${d}d atrás`;
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

// ─── News Card ────────────────────────────────────────────────────────────────

function NewsCard({
  item,
  saved,
  onToggleSave,
}: {
  item: NewsItem;
  saved: boolean;
  onToggleSave: (id: string) => void;
}) {
  const t = TOPIC[item.topic];
  const srcColor = SOURCE_COLOR[item.source] ?? "bg-white/[0.05] text-muted-foreground";

  return (
    <article className={cn(
      "group flex flex-col rounded-xl bg-card ring-1 ring-white/[0.06] hover:ring-white/[0.12] transition-all overflow-hidden",
      "border-l-2",
      t.border
    )}>
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Source + Date row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className={cn(
              "w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0",
              srcColor
            )}>
              {sourceInitial(item.source)}
            </span>
            <span className="text-[11px] text-muted-foreground/70 truncate font-medium">{item.source}</span>
          </div>
          <span className="text-[11px] text-muted-foreground/40 shrink-0" title={formatDate(item.publishedAt)}>
            {timeAgo(item.publishedAt)}
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-[15px] font-semibold leading-snug text-foreground group-hover:text-foreground/90 line-clamp-3">
          {item.headline}
        </h2>

        {/* Summary */}
        <p className="text-[13px] text-muted-foreground/70 leading-relaxed line-clamp-3 flex-1">
          {item.summary}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.05] mt-auto pt-3 gap-2">
          <div className="flex items-center gap-2">
            {/* Topic badge — dot + label only, no box */}
            <div className="flex items-center gap-1.5">
              <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", t.dot)} />
              <span className={cn("text-[11px] font-medium", t.color)}>{t.label}</span>
            </div>
            <span className="text-[11px] text-muted-foreground/40">· {item.readTime} min leitura</span>
          </div>

          <div className="flex items-center gap-1">
            {/* Save button */}
            <button
              onClick={() => onToggleSave(item.id)}
              title={saved ? "Remover da pauta" : "Salvar para pauta"}
              className={cn(
                "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                saved
                  ? "text-amber-400 bg-amber-400/10"
                  : "text-muted-foreground/50 hover:text-amber-400 hover:bg-amber-400/10"
              )}
            >
              {saved
                ? <BookmarkCheck className="w-3.5 h-3.5" />
                : <Bookmark className="w-3.5 h-3.5" />}
            </button>
            {/* Read more */}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:bg-white/[0.05] transition-colors"
              title="Ler na fonte"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

// ─── RSS Sources panel ────────────────────────────────────────────────────────

const RSS_SOURCES = [
  { name: "Meio & Mensagem",   count: 4, active: true },
  { name: "AdWeek",            count: 3, active: true },
  { name: "Marketing Week",    count: 2, active: true },
  { name: "Think with Google", count: 1, active: true },
  { name: "HubSpot Blog",      count: 3, active: true },
  { name: "Proxxima",          count: 3, active: true },
  { name: "Campaign",          count: 2, active: true },
  { name: "ESPM",              count: 3, active: true },
];

// ─── Main Page ────────────────────────────────────────────────────────────────

const ALL_TOPICS = ["todos", "ferramentas", "pesquisa", "negócios", "criatividade", "tendências"] as const;
type FilterTopic = (typeof ALL_TOPICS)[number];

export default function NoticiasPage() {
  const [topicFilter, setTopicFilter] = useState<FilterTopic>("todos");
  const [search, setSearch]           = useState("");
  const [saved, setSaved]             = useState<Set<string>>(new Set());
  const [showSaved, setShowSaved]     = useState(false);
  const [showSources, setShowSources] = useState(false);

  function toggleSave(id: string) {
    setSaved(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const filtered = useMemo(() => {
    let base = [...NEWS];
    if (showSaved)            base = base.filter(n => saved.has(n.id));
    if (topicFilter !== "todos") base = base.filter(n => n.topic === topicFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      base = base.filter(n =>
        n.headline.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.source.toLowerCase().includes(q)
      );
    }
    return base.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }, [topicFilter, search, saved, showSaved]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: NEWS.length };
    NEWS.forEach(n => { counts[n.topic] = (counts[n.topic] ?? 0) + 1; });
    return counts;
  }, []);

  return (
    <div className="flex flex-col flex-1 p-8 gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <Newspaper className="w-5 h-5 text-cyan-400 shrink-0" />
          <div>
            <h1 className="text-xl font-semibold tracking-tight leading-none">Consolidador de Notícias</h1>
            <p className="text-xs text-muted-foreground/60 mt-1.5">
              {NEWS.length} artigos · {RSS_SOURCES.length} fontes RSS · atualizado hoje
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Saved filter toggle */}
          <button
            onClick={() => setShowSaved(v => !v)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
              showSaved
                ? "bg-amber-400/10 text-amber-400 border-amber-400/30"
                : "border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-white/[0.15]"
            )}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Pauta salva
            {saved.size > 0 && (
              <span className={cn(
                "rounded-full px-1.5 py-0.5 text-[9px] leading-none font-bold tabular-nums",
                showSaved ? "bg-amber-400/20 text-amber-400" : "bg-white/[0.06] text-muted-foreground"
              )}>
                {saved.size}
              </span>
            )}
          </button>

          {/* Sources toggle */}
          <button
            onClick={() => setShowSources(v => !v)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
              showSources
                ? "bg-white/[0.05] text-foreground border-white/[0.15]"
                : "border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-white/[0.15]"
            )}
          >
            <Rss className="w-3.5 h-3.5" />
            Fontes RSS
          </button>

          {/* Refresh (visual only) */}
          <button className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-muted-foreground/60 hover:text-foreground hover:bg-white/[0.05] transition-colors">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* RSS Sources panel */}
      {showSources && (
        <div className="rounded-xl bg-card ring-1 ring-white/[0.07] p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-widest">Fontes configuradas</p>
            <button onClick={() => setShowSources(false)} className="text-muted-foreground/50 hover:text-foreground transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {RSS_SOURCES.map((s) => {
              const srcColor = SOURCE_COLOR[s.name] ?? "bg-white/[0.05] text-muted-foreground";
              return (
                <div key={s.name} className="flex items-center gap-2.5 rounded-xl ring-1 ring-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                  <span className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0", srcColor)}>
                    {sourceInitial(s.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground/80 truncate">{s.name}</p>
                    <p className="text-[10px] text-muted-foreground/50">{s.count} artigos</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search + Topic filters row */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50 pointer-events-none" />
          <Input
            placeholder="Buscar por manchete ou fonte..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-xs"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <Separator orientation="vertical" className="h-5 hidden sm:block bg-white/[0.08]" />

        {/* Topic filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {ALL_TOPICS.map((t) => {
            const isAll  = t === "todos";
            const meta   = isAll ? null : TOPIC[t as Topic];
            const filterMeta = isAll ? null : TOPIC_FILTER[t as Topic];
            const active = topicFilter === t;
            const count  = topicCounts[t] ?? 0;
            return (
              <button
                key={t}
                onClick={() => setTopicFilter(t)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium border transition-colors capitalize",
                  active
                    ? isAll
                      ? "bg-foreground text-background border-transparent"
                      : filterMeta
                    : "bg-transparent text-muted-foreground border-white/[0.08] hover:text-foreground hover:border-white/[0.15]"
                )}
              >
                {meta && <span className={cn("w-1.5 h-1.5 rounded-full", meta.dot)} />}
                {isAll ? "Todos" : meta!.label}
                <span className={cn(
                  "rounded-full px-1.5 py-0.5 text-[9px] leading-none tabular-nums",
                  active ? "bg-foreground/10" : "bg-white/[0.05]"
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground/50">
          {filtered.length} {filtered.length === 1 ? "artigo" : "artigos"}
          {showSaved && " salvos na pauta"}
          {topicFilter !== "todos" && !showSaved && ` em ${TOPIC[topicFilter as Topic].label}`}
          {search && ` para "${search}"`}
        </p>
        {(topicFilter !== "todos" || search || showSaved) && (
          <button
            onClick={() => { setTopicFilter("todos"); setSearch(""); setShowSaved(false); }}
            className="text-[11px] text-muted-foreground/50 hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <X className="w-3 h-3" /> Limpar filtros
          </button>
        )}
      </div>

      {/* News grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-14 h-14 rounded-2xl ring-1 ring-white/[0.07] bg-white/[0.02] flex items-center justify-center mb-4">
            <Newspaper className="w-6 h-6 text-muted-foreground/30" />
          </div>
          <p className="text-sm font-medium text-muted-foreground/50">
            {showSaved ? "Nenhum artigo salvo na pauta" : "Nenhum artigo encontrado"}
          </p>
          {(search || topicFilter !== "todos") && (
            <button
              onClick={() => { setSearch(""); setTopicFilter("todos"); }}
              className="mt-3 text-xs text-muted-foreground/40 hover:text-foreground underline transition-colors"
            >
              Limpar filtros
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <NewsCard
              key={item.id}
              item={item}
              saved={saved.has(item.id)}
              onToggleSave={toggleSave}
            />
          ))}
        </div>
      )}
    </div>
  );
}
