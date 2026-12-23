import Link from "next/link";
import { Home, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactActions } from "@/components/site/contact-actions";

import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { StoryScene } from "@/components/sections/storyscene";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you’re looking for doesn’t exist or has been moved.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate min-h-[max(100svh,46rem)] overflow-hidden bg-cream text-water-deep">
      <StoryScene />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 pb-52 pt-32 text-center sm:px-6 md:pt-40">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-water-deep/70">
          <Sprout className="h-4 w-4" />
          {siteConfig.name}
        </p>
        <h1 className="mt-4 font-display text-6xl font-extrabold tracking-tight sm:text-7xl">404</h1>
        <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">This field is fallow.</h2>
        <p className="mt-4 max-w-xl text-water-deep/70">
          The page you’re looking for doesn’t exist or has been moved. Let’s get you back on track —
          head home, or reach out and we’ll point you in the right direction.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to home
            </Link>
          </Button>
        </div>

        <div className="mt-10">
          <ContactActions />
        </div>
      </div>
    </section>
  );
}
