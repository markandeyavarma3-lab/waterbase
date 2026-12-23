import { StoryHero } from "@/components/sections/storyhero";
import { StoryBand } from "@/components/sections/storyband";
import { StoryStatement } from "@/components/sections/storystatement";
import { StoryDrip } from "@/components/sections/storydrip";
import { StorySunrise } from "@/components/sections/storysunrise";
import { StoryWork } from "@/components/sections/storywork";
import { StoryProducts } from "@/components/sections/storyproducts";
import { StoryTrust } from "@/components/sections/storytrust";
import { StoryCrops } from "@/components/sections/storycrops";
import { StoryApmip } from "@/components/sections/storyapmip";
import { StoryWhy } from "@/components/sections/storywhy";
import { StoryVisit } from "@/components/sections/storyvisit";
import { StoryContact } from "@/components/sections/storycontact";
import { SmoothScroll } from "@/components/site/smoothscroll";
import { DropCursor } from "@/components/site/dropcursor";
import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMeta({
  title: "Engineered irrigation for commercial sites and large farms",
  description: "Waterbase Technologies designs, supplies and installs irrigation for commercial landscapes, estates and large farms across South India. Authorised Jain, KSB and Netafim dealer, Eluru.",
  path: "/",
});

/**
 * The story homepage. Grounds alternate so the page has rhythm: cream, night,
 * cream, night, white, field green, deep green, cream, white, and it ends on a
 * sunrise. Glide scrolling and the drop cursor run here only (mouse devices).
 */
export default function Home() {
  return (
    <div className="theme-warm">
      <SmoothScroll />
      <DropCursor />

      {/* Story intro: fields at sunrise, what we do, our promise, the drip line, the numbers */}
      <StoryHero />
      <StoryBand />
      <StoryStatement />
      <StoryDrip />
      <StorySunrise />

      {/* The work and the range */}
      <StoryWork />
      <StoryProducts />
      <StoryTrust />
      <StoryCrops />

      {/* Subsidy, why us, where we are, and the way to reach us */}
      <StoryApmip />
      <StoryWhy />
      <StoryVisit />
      <StoryContact />
    </div>
  );
}
