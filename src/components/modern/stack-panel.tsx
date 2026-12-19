import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Binary,
  Boxes,
  Braces,
  Database,
  FileCode2,
  GraduationCap,
  Layers,
  Network,
  Server,
  Wind,
  Zap,
} from "lucide-react";
import { useI18n } from "@/components/language-context";

const coreStack: { label: string; icon: LucideIcon }[] = [
  { label: "React", icon: Atom },
  { label: "Next.js", icon: Layers },
  { label: "TypeScript", icon: FileCode2 },
  { label: "Node.js", icon: Server },
  { label: "Tailwind CSS", icon: Wind },
  { label: "PostgreSQL", icon: Database },
  { label: "REST APIs", icon: Network },
  { label: "Vite", icon: Zap },
];

const alsoWorksWith: { label: string; icon: LucideIcon }[] = [
  { label: "JavaScript", icon: Braces },
  { label: "Prisma", icon: Boxes },
  { label: "SQL", icon: Binary },
  { label: "Go", icon: GraduationCap },
];

function StackChip({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 px-3 py-2 text-xs text-zinc-300 transition hover:border-zinc-200/25 hover:text-zinc-100">
      <Icon size={14} className="text-zinc-100" />
      {label}
    </span>
  );
}

export function StackPanel() {
  const { t } = useI18n();

  return (
    <aside className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/20 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            {t.stackPanel.title}
          </p>
          <p className="mt-1 text-sm text-zinc-300">{t.stackPanel.subtitle}</p>
        </div>
        <span className="shrink-0 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[10px] text-zinc-500">
          {t.stackPanel.core}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {coreStack.map((item) => (
          <StackChip key={item.label} {...item} />
        ))}
      </div>

      <div className="mt-5 border-t border-zinc-800/80 pt-4">
        <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-600">
          {t.stackPanel.also}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {alsoWorksWith.map((item) => (
            <StackChip key={item.label} {...item} />
          ))}
        </div>
      </div>

      <p className="mt-auto pt-8 text-xs leading-relaxed text-zinc-500">
        {t.stackPanel.note}
      </p>
    </aside>
  );
}
