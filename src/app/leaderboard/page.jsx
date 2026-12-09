"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, Sparkles } from "lucide-react";
import LeaderboardContent from "@/components/LeaderboardContent";
import nightlife from "@/img/nightlife.webp";
import sdf from "@/img/sdf.png";

export default function LeaderboardPage() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".lb-head", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        clearProps: "transform,opacity",
      })
        .from(
          ".lb-table",
          {
            y: 24,
            opacity: 0,
            duration: 0.6,
            clearProps: "transform,opacity",
          },
          0.12,
        )
        .from(
          ".lb-card",
          {
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.09,
            clearProps: "transform,opacity",
          },
          0.18,
        )
        .from(
          ".lb-bar",
          {
            scaleY: 0,
            transformOrigin: "50% 100%",
            duration: 0.85,
            stagger: { each: 0.06, from: "center" },
            clearProps: "transform",
          },
          0.25,
        );

      return () => tl.kill();
    },
    { scope: rootRef },
  );

  return (
    <main
      ref={rootRef}
      className="fixed inset-0 overflow-y-auto overflow-x-hidden bg-ink text-sand [scrollbar-color:rgba(248,196,213,0.35)_transparent] [scrollbar-width:thin]"
    >
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <Image
          src={nightlife}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover opacity-70 blur-[4px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink" />
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top_right,rgba(248,196,213,0.16),transparent_60%)]" />
        <Image
          src={sdf}
          alt=""
          priority
          sizes="(min-width: 640px) 320px, 180px"
          className="absolute right-0 -top-7 h-auto w-44 select-none opacity-[0.07] sm:-top-12 sm:w-80"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-full max-w-6xl flex-col justify-center px-4 pb-10 pt-5 sm:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em] text-sand-dim transition-colors hover:text-sand"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>

          <Link
            href="/sponsors"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-sand backdrop-blur-md transition-colors hover:border-[#F8C4D5]/50 hover:text-[#F8C4D5]"
          >
            <Sparkles className="h-3 w-3 text-[#F8C4D5]" />
            18 Event Sponsors
          </Link>
        </div>

        <LeaderboardContent />

        <footer className="mt-7 border-t border-white/10 pt-4 font-display text-xs text-sand-dim">
          Official Grand Finale Top 10 standings · Seize da Flaq Edition III · 21–22 November 2026.
        </footer>
      </div>
    </main>
  );
}
