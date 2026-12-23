import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * ConversionTracker (the site-wide safety net) skips any link marked
 * data-gtm="call_now…" or "whatsapp_float", because those links are meant to
 * count the click themselves with an onClick. So a marked link WITHOUT its own
 * onClick is never counted at all: calls from it vanish from GA4 and Google Ads.
 * That happened once, to the night footer's call button; this keeps it from
 * happening again on any page.
 */
function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return tsxFiles(path);
    return path.endsWith(".tsx") ? [path] : [];
  });
}

describe("contact tracking markers", () => {
  it("every link marked call_now… or whatsapp_float has its own onClick", () => {
    const untracked: string[] = [];
    let marked = 0;
    for (const file of tsxFiles("src")) {
      // Arrow functions inside a tag ("=>") would end the tag early for the
      // pattern below, so they are swapped for a character that is not ">".
      const source = readFileSync(file, "utf8").replaceAll("=>", "⇒");
      const tags = source.matchAll(/<[A-Za-z][\w.]*\b[^>]*?data-gtm="(call_now[^"]*|whatsapp_float)"[^>]*>/g);
      for (const [tag, marker] of tags) {
        marked += 1;
        if (!tag.includes("onClick")) untracked.push(`${file}: ${marker}`);
      }
    }
    // Guards the test itself: if the pattern stopped matching, it would pass on nothing.
    expect(marked).toBeGreaterThan(5);
    expect(untracked).toEqual([]);
  });
});
