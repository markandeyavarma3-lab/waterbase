import { Check } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Section, Container, SectionHeading } from "@/components/site/section";
import { ProductCategories } from "@/components/sections/product-categories";
import { StoryTrust } from "@/components/sections/storytrust";
import { StoryProducts } from "@/components/sections/storyproducts";
import { ContactCTA } from "@/components/sections/contact-cta";
import { Reveal } from "@/components/sections/reveal";
import { pageMeta } from "@/lib/seo";
import { Tx } from "@/components/site/tr";

export const metadata = pageMeta({
  title: "Products",
  description: "Drip irrigation, sprinklers, filters, pumps, valves, PVC & HDPE pipes, fertigation systems and accessories from 20+ leading brands including Jain Irrigation, KSB and Netafim.",
  path: "/products",
});

const reach = ["Andhra Pradesh", "Telangana", "Karnataka", "Odisha"];

export default function ProductsPage() {
  return (
    <div className="theme-warm">
      <PageHero
        tKey="page.products"
        eyebrow="Products"
        title="Irrigation products"
        italic="and supplies."
        description="A complete range of irrigation and water-management products from 20+ trusted brands, supplied across South India and pan-India for bulk orders."
      />

      <StoryProducts showAll={false} />

      <ProductCategories />

      <Section tone="muted">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow={<Tx k="prod.reach.eyebrow">{"Supply reach"}</Tx>} title={<Tx k="prod.reach.title">{"Where"}</Tx>} italic={<Tx k="prod.reach.italic">{"we supply."}</Tx>} lead={<Tx k="prod.reach.lead">{"Genuine, warranty-backed products delivered across South India — and pan-India for bulk and project orders."}</Tx>} />
            </Reveal>
            <Reveal delay={120}>
              <div className="flex flex-wrap gap-2.5">
                {reach.map((r) => (
                  <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/20 bg-brand-green-soft px-4 py-2 text-sm font-medium text-brand-green-dark"><Check className="h-4 w-4" /> {r}</span>
                ))}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-green bg-brand-green px-4 py-2 text-sm font-medium text-white"><Check className="h-4 w-4" /> Pan-India (bulk orders)</span>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <StoryTrust />
      <ContactCTA />
    </div>
  );
}