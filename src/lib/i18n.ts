/**
 * Homepage translations: English, Telugu, Hindi.
 *
 * English is the source. Telugu and Hindi were drafted by the developer and are
 * checked by the owner before going live, so treat them as drafts until then.
 * A missing key falls back to English, never to the key name, so a half
 * translated section still reads correctly.
 *
 * Only the homepage uses this so far: the story sections at the top (hero,
 * word band, drip line, sunrise numbers). Brand names (Jain,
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

  // Word band under the hero
  "band.drip": "Drip irrigation",
  "band.sprinklers": "Sprinklers",
  "band.pumps": "KSB pumps",
  "band.pipes": "Pipes & fittings",
  "band.landscapes": "Landscapes",
  "band.subsidy": "APMIP subsidy",

  // Drip line section
  "drip.kicker": "Drip irrigation",
  "drip.title.1": "Water at the root,",
  "drip.title.2": "drop by drop.",
  "drip.sub":
    "A dripper at every plant puts water and fertiliser straight at the root, so less is lost to the sun and the weeds.",

  // Sunrise numbers: read by screen readers only, the section shows no sentence
  "stats.title": "Waterbase in numbers",

  // Rest of the homepage (round 3). Lists inside sections (process steps, product
  // descriptions, reasons) are still English only.
  "statement.kicker": "Our promise",
  "statement.lead": "We don't just sell pipes.",
  "statement.body": "We survey your land, design the system, lay it with our own crew and keep coming back to keep it running.",
  "work.kicker": "What we do",
  "work.heavy": "Irrigation engineered",
  "work.italic": "for scale.",
  "work.lead": "Commercial campuses, estates and large farms. One team owns survey, design, supply, installation and after sales, so you deal with Waterbase, not a chain of vendors.",
  "work.fields.title": "Fields & farms",
  "work.fields.desc": "Drip and sprinkler systems sized for large holdings and high value crops, designed to the land, not a catalogue.",
  "work.lawns.title": "Lawns & landscapes",
  "work.lawns.desc": "Quiet, efficient irrigation for corporate campuses, resorts and public landscapes: specified, installed and maintained.",
  "work.nurseries.title": "Nurseries & greenhouses",
  "work.nurseries.desc": "Precise water and fertigation for controlled growing, where yield and consistency are the brief.",
  "steps.kicker": "How we work",
  "steps.heavy": "Nine steps.",
  "steps.italic": "One team.",
  "steps.lead": "No passing the job to subcontractors. From understanding the land to servicing it years later, every stage stays in house.",
  "scope.title": "Scoping a project?",
  "scope.lead": "Share your acreage, crop or landscape brief and we will send back a system recommendation.",
  "products.kicker": "What we supply",
  "products.heavy": "The complete range,",
  "products.italic": "from one counter.",
  "products.all": "Browse all products",
  "products.view": "View range",
  "trust.kicker": "Our work",
  "trust.heavy": "Trusted by companies,",
  "trust.italic": "backed by 20+ brands.",
  "trust.clients": "Companies we have delivered for",
  "trust.brands": "Authorised distributor & dealer for",
  "crops.kicker": "Crop solutions",
  "crops.heavy": "Irrigation tailored",
  "crops.italic": "to your crop.",
  "crops.lead": "Every crop needs water differently. We design for what you grow, for higher yield and lower water use.",
  "crops.all": "View all crops",
  "apmip.kicker": "Government subsidy · APMIP",
  "apmip.heavy": "Drip & sprinkler subsidy,",
  "apmip.italic": "handled for you.",
  "apmip.upto": "Up to",
  "apmip.bigLabel": "subsidy for eligible farmers",
  "apmip.lead": "Under the Andhra Pradesh Micro Irrigation Project, farmers can get government subsidy on drip and sprinkler systems. We handle eligibility, paperwork, installation and inspection.",
  "apmip.guide": "Full APMIP guide",
  "apmip.s1": "Eligibility check",
  "apmip.d1": "We confirm your land, crop and category qualify for the scheme.",
  "apmip.s2": "Application & documents",
  "apmip.d2": "We prepare and file the subsidy paperwork for you.",
  "apmip.s3": "Subsidy approval",
  "apmip.d3": "We follow the sanction through the department.",
  "apmip.s4": "System installation",
  "apmip.d4": "We design and install the approved system.",
  "apmip.s5": "Inspection & release",
  "apmip.d5": "We help with the field inspection and subsidy release.",
  "why.kicker": "Why Waterbase",
  "why.heavy": "One accountable",
  "why.italic": "partner.",
  "why.lead": "Not a catalogue seller. We own the survey, the design, the install and the years that follow.",
  "visit.kicker": "Visit us · Eluru",
  "visit.heavy": "Office, shop, godown.",
  "visit.italic": "All in one place.",
  "visit.reviews": "Read our Google reviews",
  "visit.directions": "Get directions",
  "contact.kicker": "Get started",
  "contact.heavy": "Let's water your land,",
  "contact.italic": "the right way.",
  "contact.lead": "Commercial landscape, estate or farm: call, WhatsApp or ask for a callback. One team from survey to after sales.",
  "contact.whatsapp": "WhatsApp us",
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

  "band.drip": "డ్రిప్ ఇరిగేషన్",
  "band.sprinklers": "స్ప్రింక్లర్లు",
  "band.pumps": "KSB పంపులు",
  "band.pipes": "పైపులు & ఫిట్టింగ్‌లు",
  "band.landscapes": "ల్యాండ్‌స్కేపింగ్",
  "band.subsidy": "APMIP సబ్సిడీ",

  "drip.kicker": "డ్రిప్ ఇరిగేషన్",
  "drip.title.1": "ప్రతి మొక్క వేరుకే నీరు,",
  "drip.title.2": "చుక్క చుక్కగా.",
  "drip.sub":
    "ప్రతి మొక్క దగ్గర ఉండే డ్రిప్పర్ నీటిని, ఎరువును నేరుగా వేరుకే అందిస్తుంది. ఎండకు ఆవిరై, కలుపు మొక్కలకు పోయే నీరు తగ్గుతుంది.",

  "stats.title": "సంఖ్యల్లో వాటర్‌బేస్",

  "statement.kicker": "మా మాట",
  "statement.lead": "మేము పైపులు అమ్మి వెళ్ళిపోము.",
  "statement.body": "మీ భూమిని సర్వే చేస్తాం, సిస్టమ్‌ను డిజైన్ చేస్తాం, మా సొంత బృందంతో అమర్చుతాం, అది బాగా నడిచేలా మళ్ళీ మళ్ళీ వస్తూనే ఉంటాం.",
  "work.kicker": "మేము చేసే పని",
  "work.heavy": "పెద్ద స్థాయికి",
  "work.italic": "తగిన ఇరిగేషన్.",
  "work.lead": "వాణిజ్య క్యాంపస్‌లు, ఎస్టేట్లు, పెద్ద వ్యవసాయ క్షేత్రాలు. సర్వే, డిజైన్, సరఫరా, ఇన్‌స్టలేషన్, అమ్మకం తర్వాత సర్వీస్ అన్నీ ఒకే బృందం చూసుకుంటుంది. మీరు మాట్లాడేది వాటర్‌బేస్‌తో మాత్రమే, ఎంతో మంది వెండర్లతో కాదు.",
  "work.fields.title": "పొలాలు & వ్యవసాయ క్షేత్రాలు",
  "work.fields.desc": "పెద్ద భూములు, అధిక విలువ పంటల కోసం సరైన సైజులో డ్రిప్, స్ప్రింక్లర్ సిస్టమ్‌లు. కేటలాగ్ చూసి కాదు, మీ భూమిని చూసి డిజైన్.",
  "work.lawns.title": "లాన్‌లు & ల్యాండ్‌స్కేప్‌లు",
  "work.lawns.desc": "కార్పొరేట్ క్యాంపస్‌లు, రిసార్టులు, పబ్లిక్ ల్యాండ్‌స్కేప్‌ల కోసం నిశ్శబ్దంగా, సమర్థంగా పనిచేసే ఇరిగేషన్. డిజైన్, ఇన్‌స్టలేషన్, నిర్వహణ అన్నీ మేమే.",
  "work.nurseries.title": "నర్సరీలు & గ్రీన్‌హౌస్‌లు",
  "work.nurseries.desc": "నియంత్రిత సాగుకు కచ్చితమైన నీరు, ఫర్టిగేషన్. దిగుబడి, నాణ్యత ఒకేలా ఉండేలా.",
  "steps.kicker": "మేము పని చేసే విధానం",
  "steps.heavy": "తొమ్మిది దశలు.",
  "steps.italic": "ఒకే బృందం.",
  "steps.lead": "పనిని సబ్‌కాంట్రాక్టర్లకు అప్పగించం. భూమిని అర్థం చేసుకోవడం నుంచి ఏళ్ల తర్వాత సర్వీస్ వరకు ప్రతి దశ మా చేతుల్లోనే.",
  "scope.title": "ప్రాజెక్ట్ ప్లాన్ చేస్తున్నారా?",
  "scope.lead": "మీ ఎకరాలు, పంట లేదా ల్యాండ్‌స్కేప్ వివరాలు పంపండి. మీకు సరిపడే సిస్టమ్ సూచిస్తాం.",
  "products.kicker": "మేము సరఫరా చేసేవి",
  "products.heavy": "పూర్తి శ్రేణి,",
  "products.italic": "ఒకే చోట.",
  "products.all": "అన్ని ఉత్పత్తులు చూడండి",
  "products.view": "చూడండి",
  "trust.kicker": "మా పని",
  "trust.heavy": "కంపెనీల నమ్మకం,",
  "trust.italic": "20+ బ్రాండ్ల అండ.",
  "trust.clients": "మేము పని చేసిన కంపెనీలు",
  "trust.brands": "అధీకృత డిస్ట్రిబ్యూటర్ & డీలర్",
  "crops.kicker": "పంటల వారీగా",
  "crops.heavy": "మీ పంటకు",
  "crops.italic": "తగిన ఇరిగేషన్.",
  "crops.lead": "ప్రతి పంటకు నీటి అవసరం వేరు. మీరు పండించే పంటకు తగినట్టు డిజైన్ చేస్తాం, ఎక్కువ దిగుబడి, తక్కువ నీటితో.",
  "crops.all": "అన్ని పంటలు చూడండి",
  "apmip.kicker": "ప్రభుత్వ సబ్సిడీ · APMIP",
  "apmip.heavy": "డ్రిప్ & స్ప్రింక్లర్ సబ్సిడీ,",
  "apmip.italic": "మొత్తం మేమే చూసుకుంటాం.",
  "apmip.upto": "గరిష్ఠంగా",
  "apmip.bigLabel": "అర్హులైన రైతులకు సబ్సిడీ",
  "apmip.lead": "ఆంధ్రప్రదేశ్ సూక్ష్మ నీటిపారుదల ప్రాజెక్ట్ (APMIP) కింద రైతులు డ్రిప్, స్ప్రింక్లర్ సిస్టమ్‌లపై ప్రభుత్వ సబ్సిడీ పొందవచ్చు. అర్హత, పత్రాలు, ఇన్‌స్టలేషన్, తనిఖీ అన్నీ మేమే చూసుకుంటాం.",
  "apmip.guide": "పూర్తి APMIP గైడ్",
  "apmip.s1": "అర్హత పరిశీలన",
  "apmip.d1": "మీ భూమి, పంట, కేటగిరీ పథకానికి అర్హమా అని నిర్ధారిస్తాం.",
  "apmip.s2": "దరఖాస్తు & పత్రాలు",
  "apmip.d2": "సబ్సిడీ పత్రాలు మేమే తయారుచేసి దాఖలు చేస్తాం.",
  "apmip.s3": "సబ్సిడీ మంజూరు",
  "apmip.d3": "శాఖ నుంచి మంజూరు అయ్యే వరకు మేమే ఫాలో అప్ చేస్తాం.",
  "apmip.s4": "సిస్టమ్ ఇన్‌స్టలేషన్",
  "apmip.d4": "మంజూరైన సిస్టమ్‌ను డిజైన్ చేసి అమర్చుతాం.",
  "apmip.s5": "తనిఖీ & విడుదల",
  "apmip.d5": "పొలం తనిఖీ, సబ్సిడీ విడుదలలో సహాయం చేస్తాం.",
  "why.kicker": "వాటర్‌బేస్ ఎందుకు",
  "why.heavy": "బాధ్యత తీసుకునే",
  "why.italic": "ఒకే భాగస్వామి.",
  "why.lead": "మేము కేటలాగ్ అమ్మకందారులం కాదు. సర్వే, డిజైన్, ఇన్‌స్టలేషన్, ఆ తర్వాతి సంవత్సరాలు అన్నింటికీ మేమే బాధ్యులం.",
  "visit.kicker": "మమ్మల్ని కలవండి · ఏలూరు",
  "visit.heavy": "ఆఫీస్, షాప్, గోడౌన్.",
  "visit.italic": "అన్నీ ఒకే చోట.",
  "visit.reviews": "మా Google రివ్యూలు చదవండి",
  "visit.directions": "దారి చూపించు",
  "contact.kicker": "మొదలుపెడదాం",
  "contact.heavy": "మీ భూమికి నీళ్ళు,",
  "contact.italic": "సరైన పద్ధతిలో.",
  "contact.lead": "వాణిజ్య ల్యాండ్‌స్కేప్, ఎస్టేట్ లేదా పొలం: కాల్ చేయండి, WhatsApp చేయండి లేదా కాల్‌బ్యాక్ అడగండి. సర్వే నుంచి సర్వీస్ వరకు ఒకే బృందం.",
  "contact.whatsapp": "WhatsApp చేయండి",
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

  "band.drip": "ड्रिप सिंचाई",
  "band.sprinklers": "स्प्रिंकलर",
  "band.pumps": "KSB पंप",
  "band.pipes": "पाइप और फिटिंग",
  "band.landscapes": "लैंडस्केपिंग",
  "band.subsidy": "APMIP सब्सिडी",

  "drip.kicker": "ड्रिप सिंचाई",
  "drip.title.1": "हर पौधे की जड़ तक पानी,",
  "drip.title.2": "बूँद बूँद।",
  "drip.sub":
    "हर पौधे पर लगा ड्रिपर पानी और खाद सीधे जड़ तक पहुँचाता है, इसलिए धूप और खरपतवार में कम पानी बर्बाद होता है।",

  "stats.title": "आंकड़ों में वाटरबेस",

  "statement.kicker": "हमारा वादा",
  "statement.lead": "हम सिर्फ़ पाइप नहीं बेचते।",
  "statement.body": "हम आपकी ज़मीन का सर्वे करते हैं, सिस्टम डिज़ाइन करते हैं, अपनी टीम से लगाते हैं और उसे चलता रखने के लिए बार बार आते रहते हैं।",
  "work.kicker": "हम क्या करते हैं",
  "work.heavy": "बड़े पैमाने के लिए",
  "work.italic": "सिंचाई इंजीनियरिंग।",
  "work.lead": "कमर्शियल कैंपस, एस्टेट और बड़े खेत। सर्वे, डिज़ाइन, सप्लाई, इंस्टॉलेशन और आफ्टर सेल्स, सब एक ही टीम संभालती है, इसलिए आपको सिर्फ़ वाटरबेस से बात करनी होती है, कई वेंडरों से नहीं।",
  "work.fields.title": "खेत और फ़ार्म",
  "work.fields.desc": "बड़ी ज़मीन और ऊँची कीमत वाली फ़सलों के लिए सही आकार के ड्रिप और स्प्रिंकलर सिस्टम, कैटलॉग से नहीं, ज़मीन देखकर डिज़ाइन।",
  "work.lawns.title": "लॉन और लैंडस्केप",
  "work.lawns.desc": "कॉर्पोरेट कैंपस, रिसॉर्ट और पब्लिक लैंडस्केप के लिए शांत और कुशल सिंचाई: डिज़ाइन, इंस्टॉलेशन और रखरखाव।",
  "work.nurseries.title": "नर्सरी और ग्रीनहाउस",
  "work.nurseries.desc": "नियंत्रित खेती के लिए सटीक पानी और फ़र्टिगेशन, जहाँ उपज और एकरूपता सबसे ज़रूरी है।",
  "steps.kicker": "हमारा काम करने का तरीका",
  "steps.heavy": "नौ कदम।",
  "steps.italic": "एक टीम।",
  "steps.lead": "काम सबकॉन्ट्रैक्टर को नहीं सौंपते। ज़मीन समझने से लेकर सालों बाद की सर्विस तक, हर कदम हमारी अपनी टीम करती है।",
  "scope.title": "प्रोजेक्ट की योजना बना रहे हैं?",
  "scope.lead": "अपनी एकड़, फ़सल या लैंडस्केप की जानकारी भेजें, हम सही सिस्टम सुझाएँगे।",
  "products.kicker": "हम क्या सप्लाई करते हैं",
  "products.heavy": "पूरी रेंज,",
  "products.italic": "एक ही जगह।",
  "products.all": "सभी प्रोडक्ट देखें",
  "products.view": "देखें",
  "trust.kicker": "हमारा काम",
  "trust.heavy": "कंपनियों का भरोसा,",
  "trust.italic": "20+ ब्रांड का साथ।",
  "trust.clients": "जिन कंपनियों के लिए हमने काम किया",
  "trust.brands": "अधिकृत डिस्ट्रीब्यूटर और डीलर",
  "crops.kicker": "फ़सल के हिसाब से",
  "crops.heavy": "आपकी फ़सल के लिए",
  "crops.italic": "सही सिंचाई।",
  "crops.lead": "हर फ़सल की पानी की ज़रूरत अलग होती है। हम आपकी फ़सल के हिसाब से डिज़ाइन करते हैं, ज़्यादा उपज और कम पानी के लिए।",
  "crops.all": "सभी फ़सलें देखें",
  "apmip.kicker": "सरकारी सब्सिडी · APMIP",
  "apmip.heavy": "ड्रिप और स्प्रिंकलर सब्सिडी,",
  "apmip.italic": "सब हम संभालते हैं।",
  "apmip.upto": "अधिकतम",
  "apmip.bigLabel": "पात्र किसानों को सब्सिडी",
  "apmip.lead": "आंध्र प्रदेश माइक्रो इरिगेशन प्रोजेक्ट (APMIP) के तहत किसान ड्रिप और स्प्रिंकलर सिस्टम पर सरकारी सब्सिडी पा सकते हैं। पात्रता, कागज़ात, इंस्टॉलेशन और जाँच, सब हम संभालते हैं।",
  "apmip.guide": "पूरी APMIP गाइड",
  "apmip.s1": "पात्रता जाँच",
  "apmip.d1": "हम पक्का करते हैं कि आपकी ज़मीन, फ़सल और श्रेणी योजना के योग्य हैं।",
  "apmip.s2": "आवेदन और कागज़ात",
  "apmip.d2": "सब्सिडी के कागज़ात हम तैयार करके जमा करते हैं।",
  "apmip.s3": "सब्सिडी मंज़ूरी",
  "apmip.d3": "विभाग से मंज़ूरी मिलने तक हम लगातार फ़ॉलो अप करते हैं।",
  "apmip.s4": "सिस्टम इंस्टॉलेशन",
  "apmip.d4": "मंज़ूर सिस्टम को हम डिज़ाइन करके लगाते हैं।",
  "apmip.s5": "जाँच और भुगतान",
  "apmip.d5": "खेत की जाँच और सब्सिडी जारी होने में मदद करते हैं।",
  "why.kicker": "वाटरबेस क्यों",
  "why.heavy": "एक ज़िम्मेदार",
  "why.italic": "साथी।",
  "why.lead": "हम सिर्फ़ कैटलॉग बेचने वाले नहीं। सर्वे, डिज़ाइन, इंस्टॉलेशन और उसके बाद के सालों की ज़िम्मेदारी हमारी है।",
  "visit.kicker": "हमसे मिलें · एलुरु",
  "visit.heavy": "ऑफ़िस, दुकान, गोदाम।",
  "visit.italic": "सब एक ही जगह।",
  "visit.reviews": "हमारे Google रिव्यू पढ़ें",
  "visit.directions": "रास्ता देखें",
  "contact.kicker": "शुरू करें",
  "contact.heavy": "आपकी ज़मीन को पानी,",
  "contact.italic": "सही तरीके से।",
  "contact.lead": "कमर्शियल लैंडस्केप, एस्टेट या खेत: कॉल करें, WhatsApp करें या कॉलबैक माँगें। सर्वे से सर्विस तक एक ही टीम।",
  "contact.whatsapp": "WhatsApp करें",
};

const DICTS: Record<Lang, Dict> = { en, te, hi };

/** The text for `key` in `lang`, falling back to English. */
export function translate(lang: Lang, key: MessageKey): string {
  return DICTS[lang][key] ?? en[key];
}

/** Keys that `lang` has no draft for yet (they show in English). */
export function untranslatedKeys(lang: Lang): MessageKey[] {
  return (Object.keys(en) as MessageKey[]).filter((k) => DICTS[lang][k] === undefined);
}
