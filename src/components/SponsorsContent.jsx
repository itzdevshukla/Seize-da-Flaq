"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { sponsorsList } from "@/data/sponsors";
import { eventData } from "@/data/eventData";

function SponsorCard({ sponsor, index, compact }) {
  const isLink = Boolean(sponsor.href);

  const inner = (
    <>
      <div className="relative overflow-hidden rounded-xl">
        <div
          className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
            compact ? "h-20 sm:h-24 lg:h-[90px]" : "h-24 sm:h-28"
          } ${sponsor.canvasClass}`}
        >
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
            className={`h-full w-full ${sponsor.imgClass}`}
          />
        </div>

        {isLink && (
          <span
            aria-hidden
            className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-ink/70 text-[#F5EAD8]/80 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#F8C4D5] group-hover:bg-[#F8C4D5] group-hover:text-[#493451]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        )}
      </div>

      <div className="flex items-end justify-between gap-1.5 px-1.5 pb-1 pt-2">
        <div className="min-w-0">
          <p className="truncate font-display text-[9px] xl:text-[10px] font-medium uppercase tracking-[0.04em] text-[#F5EAD8]/90 group-hover:text-white">
            {sponsor.name}
          </p>
          <p className="truncate font-mono-ui text-[9px] text-sand-dim/70 transition-colors group-hover:text-[#F8C4D5]">
            {sponsor.domain}
          </p>
        </div>

        {sponsor.badge ? (
          <span className="shrink-0 rounded-full border border-[#F8C4D5]/35 bg-[#F8C4D5]/12 px-2 py-0.5 font-mono-ui text-[8px] uppercase tracking-wider text-[#F8C4D5]">
            Partner
          </span>
        ) : (
          <span className="shrink-0 font-mono-ui text-[9px] tabular-nums text-sand-dim/50">
            #{String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
    </>
  );

  const cardClasses =
    "sp-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-1.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-300 before:pointer-events-none before:absolute before:inset-x-5 before:top-0 before:z-10 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent hover:-translate-y-1.5 hover:border-[#F8C4D5]/55 hover:shadow-[0_20px_44px_-16px_rgba(255,46,136,0.45)] hover:before:via-[#F8C4D5]/90";

  return (
    <li className="list-none">
      {isLink ? (
        <a
          href={sponsor.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${sponsor.name} (${sponsor.domain})`}
          className={`${cardClasses} cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan`}
        >
          {inner}
        </a>
      ) : (
        <div className={cardClasses}>{inner}</div>
      )}
    </li>
  );
}

export default function SponsorsContent({ compact = false }) {
  return (
    <div className="w-full">
      <header className="sp-head flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.24em] text-[#F8C4D5]">
            <span className="h-px w-6 bg-[#F8C4D5]/70" />
            Edition III · {sponsorsList.length} Partners & Sponsors
          </p>
          <h2
            className={`mt-1 bg-gradient-to-r from-sand via-[#F8C4D5] to-sand bg-clip-text font-pricedown lowercase leading-[0.88] tracking-wide text-transparent ${
              compact
                ? "text-[10vw] sm:text-5xl lg:text-[3.35rem]"
                : "text-5xl sm:text-7xl"
            }`}
          >
            Powered By The Grid
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 font-mono-ui text-[10px] text-sand-dim backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#F8C4D5]" />
            Click any partner card to visit
          </span>

          <a
            href={eventData.nav.sponsor.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F8C4D5]/40 bg-[#F8C4D5]/12 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-[#F8C4D5] backdrop-blur-md transition-colors hover:bg-[#F8C4D5]/22"
          >
            Partner Next Edition
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <ul className="mt-4 sm:mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-6">
        {sponsorsList.map((sponsor, i) => (
          <SponsorCard
            key={sponsor.id}
            sponsor={sponsor}
            index={i}
            compact={compact}
          />
        ))}
      </ul>
    </div>
  );
}
