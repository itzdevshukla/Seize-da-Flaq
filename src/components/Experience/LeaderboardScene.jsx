"use client";

import { forwardRef, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SceneTransition from "@/components/SceneTransition";
import LeaderboardContent from "@/components/LeaderboardContent";
import nightlife from "@/img/nightlife.webp";

const LeaderboardScene = forwardRef(function LeaderboardScene(
  { isActive, reduced },
  ref,
) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!isActive || reduced) return undefined;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".lb-head", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        clearProps: "transform,opacity",
      })
        .from(
          ".lb-table",
          {
            y: 28,
            opacity: 0,
            duration: 0.6,
            clearProps: "transform,opacity",
          },
          0.14,
        )
        .from(
          ".lb-card",
          {
            y: 28,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          0.2,
        )
        .from(
          ".lb-bar",
          {
            scaleY: 0,
            transformOrigin: "50% 100%",
            duration: 0.85,
            stagger: { each: 0.05, from: "center" },
            clearProps: "transform",
          },
          0.3,
        );

      return () => tl.kill();
    },
    { scope: containerRef, dependencies: [isActive, reduced] },
  );

  return (
    <SceneTransition ref={ref} bgImage={nightlife} bgAlt="" showHud={false}>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/65 to-ink/95" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_at_top_right,rgba(248,196,213,0.16),transparent_60%)]" />

      <div
        ref={containerRef}
        data-scene-scroll
        className="relative flex h-full w-full flex-col justify-start lg:justify-center overflow-y-auto px-5 py-12 sm:px-12 lg:px-20 lg:py-8"
      >
        <div className="mx-auto w-full max-w-6xl">
          <LeaderboardContent compact />
        </div>
      </div>
    </SceneTransition>
  );
});

export default LeaderboardScene;
