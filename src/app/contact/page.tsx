import { Contact } from "@/components/sections/contact";
import { StoryVisit } from "@/components/sections/storyvisit";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Get in touch with Waterbase Technologies for irrigation product supply, system design, installation, project execution and APMIP subsidy assistance across South India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="theme-warm">
      <Contact />
      <StoryVisit />
    </div>
  );
}