import { GitBranch, Layers, Rocket, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { useI18n } from "@/components/language-context";
import { ProjectCase } from "@/components/ui/project-case";
import { featuredProjects, otherProjects } from "@/data/projects";
import { ModernProfile } from "./profile";
import { StackPanel } from "./stack-panel";

const workflowIcons = [Layers, ShieldCheck, Rocket];

export function ModernHome() {
  const { t } = useI18n();
  const [mainFeatured, ...sideFeatured] = featuredProjects;

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 text-zinc-100">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 lg:min-h-[520px] lg:grid-cols-[1fr_360px] lg:items-stretch">
          <ModernProfile />
          <StackPanel />
        </div>

        <section id="projetos" className="mt-16 scroll-mt-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              {t.modern.selected}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
              {t.modern.projectsTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {t.modern.projectsLead}
            </p>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProjectCase project={mainFeatured} variant="featured" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {sideFeatured.map((project) => (
                <ProjectCase
                  key={project.title}
                  project={project}
                  variant="compact"
                />
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-600">
              {t.modern.other}
            </p>
            <div className="h-px flex-1 bg-zinc-800/80" />
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <ProjectCase
                key={project.title}
                project={project}
                variant="grid"
              />
            ))}
            <a
              href="https://github.com/frosttlink"
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-52 flex-col justify-between rounded-xl border border-dashed border-zinc-800 bg-zinc-900/10 p-5 transition hover:border-zinc-200/25 hover:bg-zinc-900/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-100"
            >
              <GitBranch
                size={20}
                className="text-zinc-500 transition-colors group-hover:text-zinc-100"
              />
              <div>
                <p className="text-sm font-medium text-zinc-200">
                  {t.modern.moreGithub}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  {t.modern.moreGithubLead}
                </p>
              </div>
            </a>
          </div>
        </section>

        <section
          className="mt-12 flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900/20 px-5 py-5 sm:flex-row sm:items-center sm:gap-8"
          aria-label={t.modern.workLabel}
        >
          {t.modern.workflow.map((item, index) => {
            const Icon = workflowIcons[index];

            return (
              <div key={item.title} className="flex flex-1 items-start gap-3">
                <Icon size={18} className="mt-0.5 shrink-0 text-zinc-100" />
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        <div className="mt-14 scroll-mt-24">
          <Contact />
        </div>
      </main>

      <footer className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Leo Alves.</p>
          <span>{t.modern.availability}</span>
        </div>
      </footer>
    </div>
  );
}
