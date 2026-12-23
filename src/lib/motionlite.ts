/**
 * Should this device get the light version of the homepage motion?
 *
 * True when the visitor asked for less motion, has Data Saver on, or the phone
 * reports few CPU cores or little memory. Those phones get the still scene with
 * no scroll-driven movement, which keeps scrolling smooth and saves battery.
 * Unknown values (most browsers hide deviceMemory) count as "not lite".
 */
export function prefersLiteMotion(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return true;
  return false;
}

/**
 * Loads GSAP with ScrollTrigger registered. Imported on demand, after the page
 * is up, so the animation code never delays the first screen. The browser
 * fetches it once however many sections ask.
 */
export async function loadScrollMotion() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}
