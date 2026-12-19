import { ArrowRight, Download, MapPin } from "lucide-react";
import Image from "next/image";

export function Profile() {
  return (
    <section id="top" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <Image
          className="rounded-xl border border-zinc-800/80"
          src="https://github.com/frosttlink.png"
          width={96}
          height={96}
          alt="Foto de Leo Alves"
          priority
        />

        <div className="flex flex-col gap-1">
          <p className="text-xl font-semibold text-zinc-100">Leo Alves</p>
          <p className="text-sm text-zinc-400">
            Desenvolvedor Full-Stack · React & Node.js
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} />
              Brasil · Remoto
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-100" />
              Disponível para projetos
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <p className="inline-flex w-fit items-center rounded-full border bg-zinc-100/10 bg-zinc-100/10 px-3 py-1 text-xs font-medium text-zinc-200">
          6 anos construindo produtos web
        </p>
        <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          Eu construo interfaces e APIs que funcionam bem de verdade.
        </h1>
        <p className="max-w-xl leading-relaxed text-zinc-400">
          Sou desenvolvedor web com foco em{" "}
          <span className="text-zinc-200">
            React, Next.js, TypeScript e Node.js
          </span>
          . Gosto de pegar um problema real, desenhar a solução e entregar do
          frontend ao backend — com atenção a performance, UX e código que dá
          pra manter.
        </p>
        <p className="max-w-xl leading-relaxed text-zinc-400">
          Atualmente também estou aprofundando em{" "}
          <span className="text-zinc-200">Go</span> para backend e arquitetura
          de sistemas.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#projetos"
          className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
        >
          Ver projetos
          <ArrowRight size={16} />
        </a>
        <a
          href="#contato"
          className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 transition hover:bg-zinc-900"
        >
          Entrar em contato
        </a>
        <a
          href="/cv/CurriculoLeo2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-zinc-400 transition hover:text-zinc-100"
        >
          <Download size={16} />
          Baixar CV
        </a>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6">
        <div>
          <p className="text-2xl font-semibold text-zinc-100">8+</p>
          <p className="mt-1 text-xs text-zinc-500">Projetos públicos</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-zinc-100">Full-Stack</p>
          <p className="mt-1 text-xs text-zinc-500">Front + API + DB</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-zinc-100">UI & DX</p>
          <p className="mt-1 text-xs text-zinc-500">Foco em produto</p>
        </div>
      </div>
    </section>
  );
}
