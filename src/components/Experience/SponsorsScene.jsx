"use client";

import { forwardRef, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import SponsorsContent from "@/components/SponsorsContent";
import beachside from "@/img/beachside.webp";

const SponsorsScene = forwardRef(function SponsorsScene(
  { isActive, reduced },
  ref,
) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!isActive || reduced) return undefined;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".sp-head", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        clearProps: "transform,opacity",
      }).from(
        ".sp-card",
        {
          y: 26,
          opacity: 0,
          scale: 0.95,
          duration: 0.55,
          stagger: { amount: 0.48, from: "start" },
          clearProps: "transform,opacity",
        },
        0.15,
      );

      return () => tl.kill();
    },
    { scope: containerRef, dependencies: [isActive, reduced] },
  );

  return (
    <SceneTransition ref={ref} bgImage={beachside} bgAlt="" showHud={false}>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/88 via-ink/72 to-ink/95" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_at_top_left,rgba(255,46,136,0.16),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[280px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(63,232,210,0.08),transparent_60%)]" />

      <div
        ref={containerRef}
        data-scene-scroll
        className="relative flex h-full w-full flex-col justify-start lg:justify-center overflow-y-auto px-5 py-12 sm:px-12 lg:px-16 xl:px-20 lg:py-8"
      >
        <div className="mx-auto w-full max-w-7xl">
          <SponsorsContent compact />
        </div>
      </div>
    </SceneTransition>
  );
});

export default SponsorsScene;
