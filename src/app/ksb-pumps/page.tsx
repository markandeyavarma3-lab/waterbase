import { Gauge, Waves, ArrowUpFromLine, Zap, Sun, SlidersHorizontal, Award, MapPin, LifeBuoy, BadgePercent } from "lucide-react";
import { LandingPageTemplate } from "@/components/sections/landing-page-template";
import { KsbRanges } from "@/components/sections/ksb-ranges";
import { pageMeta } from "@/lib/seo";
import { statText } from "@/lib/site-config";

export const metadata = pageMeta({
  title: "KSB Pumps & Motors Dealer in Eluru | Waterbase Technologies",
  description: "Authorized KSB Pumps & Motors dealer in Eluru — agricultural pumps (borewell, openwell, monobloc, solar) and domestic pumps (tank filling, pressure boosting, drainage) with genuine warranty and installation.",
  path: "/ksb-pumps",
});

const TRUST_POINTS = [
  "Authorized KSB dealer — genuine pumps & motors with warranty",
  "Free pump sizing based on your borewell depth & flow needs",
  "APMIP subsidy eligible on qualifying micro-irrigation projects",
  `${statText("customers")} farmers served across AP & Telangana`,
];

const PRODUCTS = [
  { icon: ArrowUpFromLine, name: "Submersible Pumps", desc: "Borewell submersible pumps for farm, domestic and industrial water lift — matched to your depth and yield." },
  { icon: Gauge, name: "Monoblock Pumps", desc: "Compact, efficient monoblock sets for open-source and shallow-lift applications on farms and in homes." },
  { icon: Waves, name: "Openwell Pumps", desc: "Purpose-built for open wells and sumps — reliable lift with low maintenance for daily farm use." },
  { icon: Zap, name: "Pump Motors", desc: "Genuine KSB motors sized to your pump for efficient, long-running performance and lower power bills." },
  { icon: Sun, name: "Solar Pumps", desc: "Solar-powered pump sets for off-grid fields and areas with unreliable electricity supply." },
  { icon: SlidersHorizontal, name: "Starters, Panels & Controllers", desc: "Control panels, starters and protection devices to run your pump safely and extend its working life." },
];

const WHY = [
  { icon: Award, title: "Authorized KSB Dealer", desc: "Official dealer in Eluru — every pump and motor is genuine KSB with full manufacturer warranty. No duplicates." },
  { icon: MapPin, title: "Free Pump Sizing", desc: "We check your borewell depth, water yield and use-case before recommending the right pump — no guesswork." },
  { icon: LifeBuoy, title: "Installation & After-Sales", desc: "Professional installation plus ongoing maintenance and support to keep your pump running for years." },
  { icon: BadgePercent, title: "APMIP Subsidy Help", desc: "Where your project qualifies for government micro-irrigation subsidy, we handle the paperwork end to end." },
];

export default function KsbPumpsPage() {
  return (
    <div className="theme-warm">
      <LandingPageTemplate
        tKey="ad.ksb"
      badge="KSB Authorized Dealer · Eluru, AP"
      title="KSB Pumps & Motors"
      titleItalic="Genuine, Correctly Sized, Installed Right"
      description="We're the authorized KSB Pumps & Motors dealer in Eluru. Pumps for agricultural use and for domestic use, selected, supplied and installed by one team: borewell, openwell, monobloc, solar, pressure boosters and more."
      trustPoints={TRUST_POINTS}
      products={PRODUCTS}
      whyReasons={WHY}
      productsSlot={<KsbRanges />}
      formTitle="Get the Right Pump for Your Borewell"
      formDesc="Tell us your requirement and we'll recommend the right KSB pump — no commitment needed."
      formRequirement="product_supply"
      productsEyebrow="What we supply"
      productsTitle="Complete KSB Pump Range"
      productsLead="Every pump sourced directly from KSB — genuine quality for borewells, open wells, farms, homes and industrial use."
      whyEyebrow="Why choose us"
      whyTitle="The pump partner farmers trust in Eluru"
      whyLead="From pump selection to the day water flows through your system — we handle everything."
      ctaSubtitle="Ready to install?"
      ctaTitle="Get the right KSB pump for your borewell"
      ctaDesc="Call us now or send a WhatsApp — we'll recommend the right pump and schedule installation."
    />
    </div>
  );
}
