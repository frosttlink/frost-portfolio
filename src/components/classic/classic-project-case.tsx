import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
import { getProjectCopy, type Project } from "@/data/projects";
import { useI18n } from "../language-context";
import { ProjectLinks } from "./ui/project-links";

type ClassicProjectCaseProps = {
  project: Project;
};

export function ClassicProjectCase({ project }: ClassicProjectCaseProps) {
  const { language, t } = useI18n();
  const copy = getProjectCopy(project, language);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <article
          data-cursor="hover"
          className="group cursor-pointer rounded-lg border border-zinc-800 bg-zinc-950 p-4 transition hover:border-zinc-700"
        >
          <div className="mb-4 overflow-hidden rounded-md border border-zinc-800">
            <Image
              unoptimized
              src={project.image}
              alt={`${t.case.preview} ${project.title}`}
              width={600}
              height={300}
              className="h-40 w-full object-cover transition group-hover:scale-105"
            />
          </div>

          <h3 className="text-sm font-medium text-zinc-100">{project.title}</h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {copy.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-500">
            {copy.stack.slice(0, 4).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-[60] max-h-[90vh] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-950 p-6 focus:outline-none">
          <div className="flex items-start justify-between">
            <Dialog.Title className="flex items-center gap-2 text-lg font-medium text-zinc-100">
              {project.title}
              <span
                className={`inline-block h-2 w-2 rounded-full ${
                  project.featured ? "bg-zinc-300" : "bg-amber-500"
                }`}
              />
            </Dialog.Title>

            <Dialog.Close
              aria-label={t.case.close}
              className="text-zinc-400 transition hover:text-zinc-100"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <div className="mt-4 aspect-video overflow-hidden rounded-md border border-zinc-800 bg-black">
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

          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {copy.description}
          </p>

          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
            {copy.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-500">
            {copy.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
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
