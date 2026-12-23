"use client";

import { PhoneCall, Phone } from "lucide-react";
import { MotionPress } from "@/components/ui/motion-press";
import { whatsappLink, callNowTelLink } from "@/lib/site-config";
import { trackCallClick } from "@/lib/analytics";
import { CallbackTrigger } from "@/components/site/callback-dialog";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/site/languageprovider";

export function ContactActions({
  onDark = false,
  size = "lg",
  waMessage,
  showCall = false,
  className,
}: {
  onDark?: boolean;
  size?: "lg" | "xl";
  waMessage?: string;
  showCall?: boolean;
  className?: string;
}) {
  const pad = size === "xl" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm";

  // onDark kept for call-site compatibility; buttons now sink with the living
  // mesh on light grounds, so dark-section variants are no longer needed.
  void onDark;

  const { t } = useLanguage();
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      {showCall ? (
        <>
          <MotionPress>
            <a
              href={callNowTelLink()}
              onClick={trackCallClick}
              data-gtm="call_now"
              className={cn("cta-sink-primary inline-flex items-center justify-center gap-2 rounded-full font-semibold", pad)}
            >
              <Phone className="h-4 w-4" /> {t("hero.call")}
            </a>
          </MotionPress>
          <MotionPress>
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("cta-sink-secondary inline-flex items-center justify-center gap-2 rounded-full font-semibold", pad)}
            >
              <WhatsAppIcon className="h-5 w-5" /> {t("btn.whatsapp")}
            </a>
          </MotionPress>
        </>
      ) : (
        <>
          <MotionPress>
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("cta-sink-primary inline-flex items-center justify-center gap-2 rounded-full font-semibold", pad)}
            >
              <WhatsAppIcon className="h-5 w-5" /> {t("btn.whatsappMessage")}
            </a>
          </MotionPress>
          <MotionPress>
            <CallbackTrigger
              className={cn("cta-sink-secondary inline-flex items-center justify-center gap-2 rounded-full font-semibold", pad)}
            >
              <PhoneCall className="h-4 w-4" /> {t("hero.callback")}
            </CallbackTrigger>
          </MotionPress>
        </>
      )}
    </div>
  );
}
