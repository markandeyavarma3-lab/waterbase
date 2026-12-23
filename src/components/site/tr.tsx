"use client";

import { useLanguage } from "@/components/site/languageprovider";
import type { MessageKey } from "@/lib/i18n";

/**
 * Translated text inside a server component. Sections that read files on the
 * server (logos, crop photos) cannot call the language hook themselves, so they
 * drop <Tr k="..." /> in wherever a line should follow the language switch.
 */
export function Tr({ k }: { k: MessageKey }) {
  const { t } = useLanguage();
  return <>{t(k)}</>;
}
