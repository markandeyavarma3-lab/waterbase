"use client";

import { useLanguage } from "@/components/site/languageprovider";
import { hasKey, type MessageKey } from "@/lib/i18n";

/**
 * Translated text inside a server component. Sections that read files on the
 * server (logos, crop photos) cannot call the language hook themselves, so they
 * drop <Tr k="..." /> in wherever a line should follow the language switch.
 */
export function Tr({ k }: { k: MessageKey }) {
  const { t } = useLanguage();
  return <>{t(k)}</>;
}

/**
 * Like Tr, but for a key that may not exist yet: shows the English children
 * until lib/i18n.ts has `k`, then follows the language switch. Used where the
 * key is built from data (ad pages, product pages).
 */
export function Tx({ k, children }: { k: string; children: string }) {
  const { t } = useLanguage();
  return <>{hasKey(k) ? t(k) : children}</>;
}
