import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { CropsHoneycomb } from "@/components/sections/crops-grid";
import { cropsWithPhotos } from "@/components/sections/crops";
import { Tr } from "@/components/site/tr";

/** Crops we design for, as the honeycomb of crop photos, on a soft field green. */
export function StoryCrops() {
  const crops = cropsWithPhotos(14);
  if (crops.length === 0) return null;

  return (
    <section className="relative bg-[#EEF5E6] py-24 text-water-deep md:py-32">
      <Container>
        <StoryHeading kicker={<Tr k="crops.kicker" />} heavy={<Tr k="crops.heavy" />} italic={<Tr k="crops.italic" />} lead={<Tr k="crops.lead" />} />
        <CropsHoneycomb crops={crops} />
        <div className="mt-12 flex justify-center">
          <Link
            href="/crops"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-blue-deep px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
          >
            <Tr k="crops.all" />
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
