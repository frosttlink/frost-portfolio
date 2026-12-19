import Image from "next/image";
import { useI18n } from "../language-context";

export function Profile() {
  const { t } = useI18n();

  return (
    <div id="top" className="flex scroll-mt-24 flex-col gap-6">
      <div className="flex items-center gap-4">
        <Image
          className="rounded-lg border border-zinc-800/80"
          src="https://github.com/frosttlink.png"
          width={96}
          height={96}
          alt={t.classic.imageAlt}
        />

        <div className="flex flex-col">
          <p className="text-xl font-medium text-zinc-100">Frost</p>
          <span className="text-sm text-zinc-400">Web Developer</span>
        </div>
      </div>

      <div className="space-y-4 leading-relaxed text-zinc-400">
        <p>
          {t.classic.introStart}{" "}
          <span className="text-zinc-200">{t.classic.years}</span>
          {t.classic.introMiddle}{" "}
          <span className="text-zinc-200">{t.classic.tech}</span>
        </p>

        <p>
          {t.classic.focusStart} <span className="text-zinc-200">UI/UX</span>
          {t.classic.focusEnd}
        </p>

        <p>
          {t.classic.learningStart}{" "}
          <span className="text-zinc-200">Go (Golang)</span>
          {t.classic.learningEnd}
        </p>
      </div>
    </div>
  );
}
