import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
import { useI18n } from "@/components/language-context";
import { getProjectCopy, type Project } from "@/data/projects";
import { ProjectLinks } from "./project-links";

type ProjectVariant = "featured" | "grid" | "compact";

type ProjectCaseProps = {
  project: Project;
  variant?: ProjectVariant;
};

export function ProjectCase({ project, variant = "grid" }: ProjectCaseProps) {
  const { language, t } = useI18n();
  const copy = getProjectCopy(project, language);
  const isFeatured = variant === "featured";
  const isCompact = variant === "compact";
  const visibleStack = isCompact ? copy.stack.slice(0, 4) : copy.stack;

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <article
          data-cursor="hover"
          className={`group flex h-full cursor-pointer flex-col rounded-xl border border-zinc-800 bg-zinc-900/20 p-4 transition hover:border-zinc-600 hover:bg-zinc-900/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-100 ${
            isFeatured ? "lg:flex-row lg:gap-6 lg:p-5" : ""
          }`}
        >
          <div
            className={`relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 ${
              isFeatured
                ? "mb-4 h-52 lg:mb-0 lg:h-auto lg:w-1/2 lg:min-h-64"
                : isCompact
                  ? "mb-3 h-32"
                  : "mb-4 h-40"
            }`}
          >
            <Image
              unoptimized
              src={project.image}
              alt={`${t.case.preview} ${project.title}`}
              width={600}
              height={300}
              className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                isFeatured
                  ? "h-52 lg:h-full lg:min-h-64"
                  : isCompact
                    ? "h-32"
                    : "h-40"
              }`}
            />
            {project.featured && (
              <span className="absolute left-3 top-3 rounded-full border border-zinc-200/25 bg-zinc-100/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-zinc-100 backdrop-blur">
                {t.case.featured}
              </span>
            )}
            {project.liveUrl && (
              <span className="absolute bottom-3 right-3 rounded-full border border-zinc-700 bg-zinc-950/80 px-2.5 py-1 text-[10px] font-medium text-zinc-300 backdrop-blur">
                {t.case.live}
              </span>
            )}
          </div>

          <div
            className={`flex flex-1 flex-col ${isFeatured ? "lg:justify-center lg:py-2" : ""}`}
          >
            <h3
              className={`font-medium text-zinc-100 ${isFeatured ? "text-lg" : "text-sm"}`}
            >
              {project.title}
            </h3>
            <p
              className={`mt-2 flex-1 leading-relaxed text-zinc-400 ${
                isFeatured ? "text-sm lg:text-base" : "text-sm"
              }`}
            >
              {copy.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-zinc-500">
              {visibleStack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-zinc-800 bg-zinc-950/50 px-2 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
            <span className="mt-4 text-xs font-medium text-zinc-100 transition group-hover:text-zinc-100">
              {t.case.view}
            </span>
          </div>
        </article>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[60] max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl focus:outline-none sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-xl font-semibold text-zinc-100">
                {project.title}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-zinc-500">
                {t.case.dialogContext}
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label={t.case.close}
              className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-100"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <div className="mt-6 aspect-video overflow-hidden rounded-lg border border-zinc-800 bg-black">
            {project.videoUrl ? (
              <video
                src={project.videoUrl}
                poster={project.posterUrl ?? project.image}
                aria-label={`${t.case.demoVideo}: ${project.title}`}
                className="h-full w-full object-cover"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <Image
                unoptimized
                src={project.image}
                alt={`${t.case.preview} ${project.title}`}
                width={800}
                height={400}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-zinc-400">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                {t.case.overview}
              </p>
              <p className="mt-2">{copy.description}</p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                {t.case.delivered}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {copy.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-zinc-300"
                  >
                    <span className="mr-2 text-zinc-100">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                {t.case.decisions}
              </p>
              <div className="mt-2 space-y-2">
                {copy.decisions.map((decision) => (
                  <p
                    key={decision}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2"
                  >
                    {decision}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                {t.case.stack}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-400">
                {copy.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-900/50 px-2 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end border-t border-zinc-800 pt-5">
            <ProjectLinks
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
