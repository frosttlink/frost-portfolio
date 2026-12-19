import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../language-context";
import { LanguageSwitch } from "../language-switch";
import { DownloadCV } from "./download-cv";
import { NavButton } from "./ui/nav-button";

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  function scrollTo(id: string) {
    setOpen(false);

    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
        <div>
          <span className="text-lg font-semibold text-zinc-100">frost.</span>
          <span className="text-lg font-semibold text-zinc-600">dev</span>
        </div>

        <nav className="hidden md:flex gap-6 text-sm text-zinc-400">
          <NavButton
            label={t.nav.home}
            onClick={() => scrollTo("top")}
            className="hover:text-zinc-100"
          />
          <NavButton
            label={t.nav.projects}
            onClick={() => scrollTo("projetos")}
            className="hover:text-zinc-100"
          />
          <NavButton
            label={t.nav.contact}
            onClick={() => scrollTo("contato")}
            className="hover:text-zinc-100"
          />

          <LanguageSwitch />
          <DownloadCV />
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          className="md:hidden text-zinc-100"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950">
          <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col gap-4">
            <NavButton
              label={t.nav.home}
              onClick={() => scrollTo("top")}
              className="text-zinc-400 hover:text-zinc-100 text-left"
            />
            <NavButton
              label={t.nav.projects}
              onClick={() => scrollTo("projetos")}
              className="text-zinc-400 hover:text-zinc-100 text-left"
            />
            <NavButton
              label={t.nav.contact}
              onClick={() => scrollTo("contato")}
              className="text-zinc-400 hover:text-zinc-100 text-left"
            />
            <LanguageSwitch />
            <DownloadCV />
          </div>
        </div>
      )}
    </header>
  );
}
