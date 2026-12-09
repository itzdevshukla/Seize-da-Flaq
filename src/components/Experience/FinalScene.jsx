"use client";

import { forwardRef, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import SceneTransition from "@/components/SceneTransition";
import { eventData } from "@/data/eventData";
import { animateFinalIn } from "@/animations/introAnimations";
import { attachMagnetic } from "@/animations/sharedAnimations";
import image from "@/img/evening.webp";

const FinalScene = forwardRef(function FinalScene(
  { isActive, onViewLeaderboard, onViewSponsors },
  ref,
) {
  const router = useRouter();
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const buttonRef = useRef(null);
  const metaRef = useRef(null);
  const socialsRef = useRef([]);

  useGSAP(() => {
    if (!isActive) return undefined;
    const headingLines =
      headingRef.current?.querySelectorAll(".line-inner") ?? [];

    const tl = animateFinalIn({
      headingLines,
      sub: subRef.current,
      button: buttonRef.current,
      meta: metaRef.current,
      socials: socialsRef.current,
    });

    const detachMagnetic = attachMagnetic(buttonRef.current, 0.25);

    return () => {
      tl.kill();
      detachMagnetic();
    };
  }, [isActive]);

  const handlePrimaryCta = () => {
    if (onViewLeaderboard) {
      onViewLeaderboard();
    } else {
      router.push("/leaderboard");
    }
  };

  return (
    <SceneTransition ref={ref} bgImage={image} bgAlt="" showHud={false}>
      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center bg-ink/45 backdrop-blur-xs">
        <h2
          ref={headingRef}
          className="font-display text-[11vw] sm:text-6xl lg:text-7xl leading-[0.95] text-sand"
        >
          {eventData.cta.heading.split("\n").map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <span className="line-inner block font-pricedown text-[#F5EAD8]">
                {line}
              </span>
            </span>
          ))}
        </h2>

        <p
          ref={subRef}
          className="mt-6 max-w-lg font-body text-sand-dim text-sm sm:text-base"
        >
          {eventData.cta.sub}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            ref={buttonRef}
            type="button"
            onClick={handlePrimaryCta}
            className="inline-flex lowercase items-center gap-2 border-2 border-sand bg-sand px-9 py-3.5 font-pricedown text-[19px] tracking-[0.06em] text-ink transition-colors hover:bg-ink hover:text-sand"
          >
            {eventData.cta.buttonLabel}
          </button>

          {onViewSponsors && (
            <button
              type="button"
              onClick={onViewSponsors}
              className="inline-flex lowercase items-center gap-2 border-2 border-sand/35 bg-ink/50 px-7 py-3.5 font-pricedown text-[19px] tracking-[0.06em] text-sand backdrop-blur-md transition-colors hover:border-[#F8C4D5] hover:text-[#F8C4D5]"
            >
              Our Sponsors
            </button>
          )}
        </div>

        <Link
          href="/pre-screening/results"
          className="mt-5 font-display text-[10px] uppercase tracking-[0.22em] text-sand-dim transition-colors hover:text-[#F8C4D5]"
        >
          Check Pre-Screening Results →
        </Link>

        {/* Contact details */}
        <div
          ref={metaRef}
          className="mt-10 font-display flex flex-col items-center gap-2 text-[10px] tracking-[0.2em] text-sand-dim"
        >
          <div>
            {eventData.dates.label} — {eventData.venue.name},{" "}
            {eventData.venue.city}
          </div>
          <div>events@cyberonites.com</div>
        </div>

        {/* Social handles bar */}
        <div className="mt-7 flex items-center gap-8 border-t border-sand-dim/30 pt-6">
          {eventData.socials.map((social, i) => (
            <button
              key={social.label}
              ref={(el) => (socialsRef.current[i] = el)}
              type="button"
              onClick={() =>
                window.open(social.href, "_blank", "noopener,noreferrer")
              }
              className="flex items-center gap-1 font-display text-[11px] tracking-[0.2em] text-sand-dim transition-colors hover:text-cyan"
            >
              {social.label}
              <ArrowUpRight size={12} />
            </button>
          ))}
        </div>
      </div>
    </SceneTransition>
  );
});

export default FinalScene;
