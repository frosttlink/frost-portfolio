import { useI18n } from "@/components/language-context";
import { projects } from "@/data/projects";
import { ClassicProjectCase } from "./classic-project-case";
import { Contact } from "./contact";
import { Header } from "./header";
import { Profile } from "./profile";
import { Stacks } from "./stacks";

export function ClassicHome() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen pt-24">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <Profile />

          <div className="flex flex-col gap-6">
            <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
              {t.classic.stacks}
            </h2>
            <Stacks />
          </div>
        </div>

        <section id="projetos" className="mt-10 scroll-mt-24">
          <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            {t.classic.projects}
          </h2>

          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ClassicProjectCase key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="contato" className="mt-10 scroll-mt-24">
          <Contact />
        </section>
      </main>

      <footer className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} frost.dev</p>
          <span>{t.classic.availability}</span>
        </div>
      </footer>
    </div>
  );
}
