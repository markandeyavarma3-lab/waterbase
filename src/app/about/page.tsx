import { PageHero } from "@/components/site/page-hero";
import { StorySunrise } from "@/components/sections/storysunrise";
import { StoryWhy } from "@/components/sections/storywhy";
import { Credentials } from "@/components/sections/credentials";
import { StoryTrust } from "@/components/sections/storytrust";
import { AwardsList } from "@/components/sections/awards-list";
import { ServiceAreas } from "@/components/sections/service-areas";
import { StoryVisit } from "@/components/sections/storyvisit";
import { ContactCTA } from "@/components/sections/contact-cta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description: "Waterbase Technologies — irrigation partners in Eluru since 2000. Commercial landscapes, estates and large farms across South India. Authorised Jain, KSB and Netafim dealer.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="theme-warm">
      <PageHero
        tKey="page.about"
        eyebrow="About us"
        title="Irrigation partners"
        italic="since 2000."
        description="Survey, design, supply and installation for commercial landscapes, estates and large farms — from one accountable team in Eluru."
      />
      <StorySunrise />
      <StoryWhy />
      <Credentials />
      <StoryTrust />
      <AwardsList />
      <ServiceAreas />
      <StoryVisit />
      <ContactCTA />
    </div>
  );
}
