/**
 * Homepage translations: English, Telugu, Hindi.
 *
 * English is the source. Telugu and Hindi were drafted by the developer and are
 * checked by the owner before going live, so treat them as drafts until then.
 * A missing key falls back to English, never to the key name, so a half
 * translated section still reads correctly.
 *
 * Only the homepage uses this so far (stage 1: the hero). Brand names (Jain,
 * KSB, Netafim) and figures stay in English and Latin digits in every language,
 * which is how farmers see them on the products themselves.
 */

import { siteConfig } from "@/lib/site-config";

export const LANGS = [
  { code: "en", label: "EN", name: "English" },
  { code: "te", label: "తెలుగు", name: "Telugu" },
  { code: "hi", label: "हिंदी", name: "Hindi" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];

export const DEFAULT_LANG: Lang = "en";

export function isLang(value: unknown): value is Lang {
  return LANGS.some((l) => l.code === value);
}

const en = {
  "lang.switch": "Choose language",

  // English badge stays owner-edited in site-config, so there is one source.
  "hero.badge": siteConfig.heroBadge,
  "hero.title.1": "Complete",
  "hero.title.2": "water management,",
  "hero.title.3": "engineered end to end.",
  "hero.sub":
    "Survey, design, supply and installation for commercial landscapes, estates and large farms — one accountable team from first site visit to after-sales.",
  "hero.call": "Call now",
  "hero.callback": "Request a callback",
  "hero.trust.dealer": "Authorised distributor & dealer",
  "hero.trust.brands": "20+ brands",

  "stats.customers": "Customers served",
  "stats.acres": "Acres irrigated",
  "stats.projects": "Corporate projects",
  "stats.districts": "Districts served",
  "stats.states": "States served",
} as const;

export type MessageKey = keyof typeof en;
type Dict = Partial<Record<MessageKey, string>>;

const te: Dict = {
  "lang.switch": "భాషను ఎంచుకోండి",

  "hero.badge": "25+ సంవత్సరాల నమ్మకమైన అనుభవం",
  "hero.title.1": "సంపూర్ణ",
  "hero.title.2": "నీటి నిర్వహణ,",
  "hero.title.3": "సర్వే నుంచి సర్వీస్ వరకు.",
  "hero.sub":
    "పెద్ద వ్యవసాయ క్షేత్రాలు, ఎస్టేట్లు, వాణిజ్య ల్యాండ్‌స్కేప్‌ల కోసం సర్వే, డిజైన్, సరఫరా, ఇన్‌స్టలేషన్ — మొదటి సైట్ విజిట్ నుంచి అమ్మకం తర్వాత సర్వీస్ వరకు ఒకే బాధ్యతగల బృందం.",
  "hero.call": "ఇప్పుడే కాల్ చేయండి",
  "hero.callback": "మేమే మీకు కాల్ చేస్తాం",
  "hero.trust.dealer": "అధీకృత డిస్ట్రిబ్యూటర్ & డీలర్",
  "hero.trust.brands": "20+ బ్రాండ్లు",

  "stats.customers": "సేవలందుకున్న వినియోగదారులు",
  "stats.acres": "ఎకరాలకు సాగునీరు",
  "stats.projects": "కార్పొరేట్ ప్రాజెక్టులు",
  "stats.districts": "జిల్లాల్లో సేవలు",
  "stats.states": "రాష్ట్రాల్లో సేవలు",
};

const hi: Dict = {
  "lang.switch": "भाषा चुनें",

  "hero.badge": "25+ वर्षों का भरोसेमंद अनुभव",
  "hero.title.1": "संपूर्ण",
  "hero.title.2": "जल प्रबंधन,",
  "hero.title.3": "सर्वे से सर्विस तक।",
  "hero.sub":
    "बड़े खेतों, एस्टेट और कमर्शियल लैंडस्केप के लिए सर्वे, डिज़ाइन, सप्लाई और इंस्टॉलेशन — पहली साइट विज़िट से आफ्टर-सेल्स सर्विस तक एक ही ज़िम्मेदार टीम।",
  "hero.call": "अभी कॉल करें",
  "hero.callback": "हम आपको कॉल करेंगे",
  "hero.trust.dealer": "अधिकृत डिस्ट्रीब्यूटर और डीलर",
  "hero.trust.brands": "20+ ब्रांड",

  "stats.customers": "ग्राहकों को सेवा",
  "stats.acres": "एकड़ में सिंचाई",
  "stats.projects": "कॉर्पोरेट प्रोजेक्ट",
  "stats.districts": "ज़िलों में सेवा",
  "stats.states": "राज्यों में सेवा",
};

const DICTS: Record<Lang, Dict> = { en, te, hi };

/** The text for `key` in `lang`, falling back to English. */
export function translate(lang: Lang, key: MessageKey): string {
  return DICTS[lang][key] ?? en[key];
}
