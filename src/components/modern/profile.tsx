import { ArrowRight, Download, MapPin } from "lucide-react";
import Image from "next/image";
import { useI18n } from "@/components/language-context";

export function ModernProfile() {
  const { t } = useI18n();

  return (
    <section id="top" className="h-full scroll-mt-24">
      <div className="flex h-full flex-col gap-6">
        <div className="flex items-center gap-4">
          <Image
            className="rounded-xl border border-zinc-800/80"
            src="https://github.com/frosttlink.png"
            width={80}
            height={80}
            alt={t.profile.imageAlt}
            priority
          />
          <div className="flex flex-col gap-1">
            <p className="text-lg font-semibold text-zinc-100">Leo Alves</p>
            <p className="text-sm text-zinc-400">{t.profile.role}</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} />
                {t.profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-100" />
                {t.profile.available}
              </span>
            </div>
          </div>
        </div>

        <div>
          <p className="inline-flex w-fit items-center rounded-full border border-zinc-200/25 bg-zinc-100/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-100">
            {t.profile.years}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-zinc-100 sm:text-5xl">
            {t.profile.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.profile.introLead}{" "}
            <span className="text-zinc-200">{t.profile.introTech}</span>
            {t.profile.introTail}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.profile.goLead} <span className="text-zinc-200">Go</span>{" "}
            {t.profile.goTail}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-100"
          >
            {t.profile.viewProjects}
            <ArrowRight size={16} />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-100"
          >
            {t.profile.contact}
          </a>
          <a
            href="/cv/CurriculoLeo2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md px-2 py-2.5 text-sm text-zinc-400 transition hover:text-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-100"
          >
            <Download size={16} />
            {t.profile.downloadCv}
          </a>
        </div>

        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
          <span>
            <span className="text-zinc-300">8+</span> {t.profile.projectsPublic}
          </span>
          <span>
            <span className="text-zinc-300">Full-stack</span>{" "}
            {t.profile.fullstack}
          </span>
          <span>
            <span className="text-zinc-300">UI & DX</span> {t.profile.uiDx}
          </span>
        </div>
      </div>
    </section>
  );
}
