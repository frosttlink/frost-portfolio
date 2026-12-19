import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { DownloadCV } from "./download-cv";
import { useI18n } from "./language-context";
import { LanguageSwitch } from "./language-switch";
import { NavButton } from "./ui/nav-button";

const navItems = [
  { id: "top", key: "home" },
  { id: "projetos", key: "projects" },
  { id: "contato", key: "contact" },
] as const;

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  function scrollTo(id: string) {
    setOpen(false);
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <button
          type="button"
          onClick={() => scrollTo("top")}
          className="text-lg font-semibold tracking-tight text-zinc-100"
          aria-label={t.nav.backToTop}
        >
          frost<span className="text-zinc-600">.dev</span>
        </button>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label={t.nav.mainLabel}
        >
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              label={t.nav[item.key]}
              onClick={() => scrollTo(item.id)}
              className={`rounded-md px-3 py-2 text-sm transition ${
                active === item.id
                  ? "text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-200"
              }`}
            />
          ))}
          <div className="ml-3 flex items-center gap-2">
            <LanguageSwitch />
            <DownloadCV />
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          className="rounded-md p-2 text-zinc-100 transition hover:bg-zinc-900 md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-zinc-800 bg-zinc-950 md:hidden"
          aria-label={t.nav.mobileLabel}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {navItems.map((item) => (
              <NavButton
                key={item.id}
                label={t.nav[item.key]}
                onClick={() => scrollTo(item.id)}
                className={`rounded-md px-3 py-2 text-left text-sm transition ${
                  active === item.id
                    ? "bg-zinc-900 text-zinc-100"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              />
            ))}
            <div className="mt-2 flex items-center gap-2">
              <LanguageSwitch />
              <DownloadCV />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
