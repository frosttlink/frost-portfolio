import { Languages } from "lucide-react";
import { useI18n } from "./language-context";

export function LanguageSwitch() {
  const { language, toggleLanguage, t } = useI18n();
  const label =
    language === "pt" ? t.nav.switchToEnglish : t.nav.switchToPortuguese;

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={label}
      title={label}
      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-2.5 py-2 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-100"
    >
      <Languages size={14} />
      {language === "pt" ? "EN" : "PT"}
    </button>
  );
}
