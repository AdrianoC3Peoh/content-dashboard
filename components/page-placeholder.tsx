import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PagePlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  badge?: string;
}

export function PagePlaceholder({
  title,
  description,
  icon: Icon,
  features,
  badge = "Em breve",
}: PagePlaceholderProps) {
  return (
    <div className="flex-1 p-8">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <Badge variant="secondary" className="text-xs">
              {badge}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <div
            key={feature}
            className="rounded-xl border border-border bg-card px-5 py-4"
          >
            <div className="w-2 h-2 rounded-full bg-muted-foreground/40 mb-3" />
            <p className="text-sm text-muted-foreground">{feature}</p>
          </div>
        ))}
      </div>

      {/* Placeholder canvas */}
      <div className="mt-8 rounded-xl border border-dashed border-border bg-muted/20 flex items-center justify-center h-64">
        <div className="text-center">
          <Icon className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground/50">
            Conteúdo será renderizado aqui
          </p>
        </div>
      </div>
    </div>
  );
}
