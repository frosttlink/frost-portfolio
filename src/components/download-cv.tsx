import { Download } from "lucide-react";

export function DownloadCV() {
  return (
    <a
      href="/cv/CurriculoLeo2026.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-100"
    >
      <Download size={16} />
      Download CV
    </a>
  );
}
