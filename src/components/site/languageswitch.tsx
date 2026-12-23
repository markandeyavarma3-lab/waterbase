"use client";

import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/site/languageprovider";

/**
 * EN | తెలుగు | हिंदी pill. Each label is written in its own script, so a
 * visitor recognises their language without reading English first.
 * Compact on phones (it shares the header bar with the menu and wordmark).
 */
export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t("lang.switch")}
      className={cn(
        "flex shrink-0 items-center rounded-full border border-water-deep/10 bg-white/70 p-0.5",
        className
      )}
    >
      {LANGS.map((l) => {
        const on = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={on}
            title={l.name}
            onClick={() => setLang(l.code)}
            // The phone's own font, not our web font: every Android phone and
            // iPhone has Telugu and Devanagari built in, and using our web font
            // here made every English visitor download ~240 KB of Telugu and
            // Hindi fonts just to draw these two labels.
            style={{ fontFamily: "system-ui, sans-serif" }}
            className={cn(
              "min-h-8 rounded-full px-2 text-[0.72rem] font-semibold leading-none transition-colors sm:px-2.5 sm:text-xs",
              on ? "bg-brand-green-dark text-white shadow-sm" : "text-water-deep/75 hover:text-water-deep"
            )}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
