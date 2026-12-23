import { PRODUCT_CATEGORIES, PRODUCT_GROUPS } from "@/lib/products";
import { listLogos } from "@/lib/logos";
import { ProductRide } from "@/components/sections/productride";

const groupTitle = Object.fromEntries(PRODUCT_GROUPS.map((g) => [g.id, g.title]));

/**
 * The product range as a sideways ride (see productride.tsx). Runs on the
 * server so it can pick each category's first photo from
 * /public/products/<folder>/; drop a new photo in and it appears.
 */
export function StoryProducts({ showAll = true }: { showAll?: boolean } = {}) {
  const items = PRODUCT_CATEGORIES.map((c) => ({
    folder: c.folder,
    title: c.title,
    desc: c.desc,
    group: groupTitle[c.group],
    subsidy: c.group === "micro-irrigation",
    image: listLogos(`products/${c.folder}`)[0]?.src ?? null,
  }));
  return <ProductRide items={items} showAll={showAll} />;
}
