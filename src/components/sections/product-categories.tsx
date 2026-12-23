import { Section, Container, SectionHeading } from "@/components/site/section";
import { Stagger, StaggerItem } from "@/components/sections/stagger";
import { ProductCard } from "@/components/ui/product-card";
import { listImages } from "@/lib/logos";
import { PRODUCT_GROUPS, categoriesInGroup } from "@/lib/products";
import { Tx } from "@/components/site/tr";

export function ProductCategories() {
  return (
    <Section tone="field">
      <Container>
        <SectionHeading
          eyebrow={<Tx k="prod.range.eyebrow">Full range</Tx>}
          title={<Tx k="prod.range.title">Our complete</Tx>}
          italic={<Tx k="prod.range.italic">product range.</Tx>}
          lead={<Tx k="prod.range.lead">From a single dripper to turnkey micro-irrigation projects — everything we supply, design and install, all under one roof from 20+ trusted brands.</Tx>}
        />

        <div className="mt-12 space-y-24">
          {PRODUCT_GROUPS.map((group) => (
            <div key={group.id}>
              <h2 className="mb-8 flex items-baseline gap-4 font-display text-2xl font-extrabold tracking-[-0.02em] text-brand-blue-deep sm:text-3xl">
                <span className="h-px w-10 translate-y-[-0.35em] bg-brand-green" aria-hidden="true" />
                {group.title}
              </h2>
              <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categoriesInGroup(group.id).map((c) => {
                  const images = listImages(`products/${c.folder}`);
                  return (
                    // id: the products ride above links straight to each category.
                    <StaggerItem key={c.title} className="h-full">
                      <span id={c.folder} className="block scroll-mt-28" aria-hidden="true" />
                      <ProductCard
                        title={c.title}
                        description={c.desc}
                        iconSmall={<c.icon className="h-5 w-5" />}
                        images={images}
                      />
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
