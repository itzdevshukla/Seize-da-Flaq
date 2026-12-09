"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Crown,
  Flag,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Trophy,
} from "lucide-react";
import { finaleLeaderboard } from "@/data/finaleLeaderboard";

const padRank = (n) => String(n).padStart(2, "0");

function tierMeta(rank) {
  if (rank === 1) return { label: "Grand Finale Champion", accent: "text-[#F8C4D5]" };
  if (rank <= 3) return { label: "Podium Finisher", accent: "text-cyan" };
  return { label: "Top 10 Finalist", accent: "text-sand-dim" };
}

function SelectedSpotlight({ team, teams, maxFlags, maxScore, onSelect, compact }) {
  const idx = team ? teams.findIndex((t) => t.rank === team.rank) : -1;
  const prev = idx > 0 ? teams[idx - 1] : null;
  const next = idx >= 0 && idx < teams.length - 1 ? teams[idx + 1] : null;
  const pct = team ? Math.min(100, Math.round((team.score / maxScore) * 100)) : 0;
  const tier = team ? tierMeta(team.rank) : null;

  return (
    <section
      aria-live="polite"
      className={`lb-card relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#F8C4D5]/60 before:to-transparent ${
        compact ? "p-3.5 sm:p-4" : "p-4 sm:p-5"
      }`}
    >
      {team && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-5 right-3 select-none font-pricedown text-8xl leading-none text-white/[0.04]"
        >
          {padRank(team.rank)}
        </span>
      )}

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 min-w-[3.25rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#F8C4D5] to-[#F0A9C0] px-2.5 text-[#493451] shadow-[0_8px_24px_-8px_rgba(248,196,213,0.75)]">
            {team?.rank === 1 ? (
              <Crown className="h-3.5 w-3.5" strokeWidth={2.3} />
            ) : (
              <span className="font-display text-[8px] font-semibold uppercase tracking-[0.18em] opacity-75">
                Rank
              </span>
            )}
            <span className="font-pricedown text-xl leading-none">
              #{padRank(team?.rank ?? 1)}
            </span>
          </div>

          <div className="min-w-0">
            <span className={`inline-flex items-center gap-1.5 font-display text-[9px] uppercase tracking-[0.2em] ${tier?.accent}`}>
              <Trophy className="h-3 w-3" />
              {tier?.label}
            </span>
            <h3 className="mt-0.5 truncate font-display text-base sm:text-lg font-semibold text-[#F5EAD8]">
              {team?.name}
            </h3>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="font-mono-ui text-xl sm:text-2xl font-medium tabular-nums leading-none text-[#F8C4D5]">
            {team?.score.toLocaleString("en-US")}
          </p>
          <p className="mt-0.5 font-mono-ui text-[10px] tabular-nums text-sand-dim">
            / {maxScore} pts
          </p>
        </div>
      </div>

      <div className="relative mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <span className="block font-display text-[8px] uppercase tracking-[0.18em] text-sand-dim">
            Flags
          </span>
          <span className="mt-0.5 inline-flex items-center gap-1 font-mono-ui text-xs sm:text-sm text-cyan">
            <Flag className="h-3 w-3" />
            {team?.flags}/{maxFlags}
          </span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <span className="block font-display text-[8px] uppercase tracking-[0.18em] text-sand-dim">
            Pool Share
          </span>
          <span className="mt-0.5 block font-mono-ui text-xs sm:text-sm text-[#F5EAD8]">
            {pct}%
          </span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <span className="block font-display text-[8px] uppercase tracking-[0.18em] text-sand-dim">
            Last Flag
          </span>
          <span className="mt-0.5 inline-flex items-center gap-1 truncate font-mono-ui text-[11px] sm:text-xs text-[#F5EAD8]">
            <Clock className="h-3 w-3 shrink-0 text-[#F8C4D5]/75" />
            {team?.shortTime}
          </span>
        </div>
      </div>

      <div className="relative mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#F8C4D5] via-magenta to-cyan transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="relative mt-2.5 grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onSelect(prev)}
          className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-left font-display text-[11px] text-sand transition-colors hover:border-[#F8C4D5]/50 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="h-3.5 w-3.5 shrink-0 text-[#F8C4D5]" />
          <span className="min-w-0 truncate">
            {prev ? `#${padRank(prev.rank)} ${prev.name}` : "Top Rank"}
          </span>
        </button>

        <button
          type="button"
          disabled={!next}
          onClick={() => next && onSelect(next)}
          className="flex min-w-0 items-center justify-end gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-right font-display text-[11px] text-sand transition-colors hover:border-[#F8C4D5]/50 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span className="min-w-0 truncate">
            {next ? `#${padRank(next.rank)} ${next.name}` : "Rank #10"}
          </span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#F8C4D5]" />
        </button>
      </div>
    </section>
  );
}

function SkylineChart({ teams, selected, onSelect, compact }) {
  const chartH = compact ? 156 : 210;
  const minH = compact ? 74 : 90;

  const scores = teams.map((t) => t.score);
  const maxS = Math.max(...scores);
  const minS = Math.min(...scores);
  const span = Math.max(1, maxS - minS);

  // Mountain order: ...6, 4, 2, [1], 3, 5, 7...
  const left = [];
  const right = [];
  teams.slice(1).forEach((t, i) => (i % 2 === 0 ? left : right).push(t));
  const order = teams.length ? [...left.reverse(), teams[0], ...right] : [];

  const heightFor = (t) => {
    const ratio = (t.score - minS) / span;
    return Math.round(minH + ratio * (chartH - minH));
  };

  return (
    <section
      aria-label="Top 10 Skyline Chart"
      className={`lb-card relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#F8C4D5]/55 before:to-transparent ${
        compact ? "p-3.5 sm:p-4" : "p-4 sm:p-5"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-pricedown text-xl sm:text-2xl lowercase leading-none text-sand">
          Score Skyline
        </h3>
        <span className="font-display text-[9px] uppercase tracking-[0.2em] text-sand-dim">
          Click tower to inspect
        </span>
      </div>

      <div className="relative mt-2.5">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:100%_25%]"
          style={{ height: chartH }}
        />

        <div
          className="relative flex items-end gap-1 sm:gap-1.5"
          style={{ height: chartH + 24 }}
        >
          {order.map((t) => {
            const isSel = selected?.rank === t.rank;
            const first = t.rank === 1;
            const podium = t.rank <= 3;

            return (
              <button
                key={t.rank}
                type="button"
                onClick={() => onSelect(t)}
                aria-pressed={isSel}
                aria-label={`${t.name}, rank ${t.rank}, ${t.score} points`}
                className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end outline-none"
              >
                {first && (
                  <Crown className="mb-1 h-4 w-4 text-[#F8C4D5] drop-shadow-[0_0_10px_rgba(248,196,213,0.9)]" />
                )}
                <span
                  className={`lb-bar relative flex w-full flex-col items-center overflow-hidden rounded-t-xl border border-b-0 pb-2 pt-1.5 transition-[box-shadow,border-color] duration-300 ${
                    first
                      ? "border-[#F8C4D5]/60 bg-gradient-to-b from-[#F8C4D5]/50 via-[#F8C4D5]/18 to-[#F8C4D5]/[0.03]"
                      : podium
                        ? "border-[#F8C4D5]/30 bg-gradient-to-b from-[#F8C4D5]/25 via-[#F8C4D5]/10 to-white/[0.02]"
                        : "border-white/15 bg-gradient-to-b from-white/[0.16] via-white/[0.05] to-white/[0.02]"
                  } ${
                    isSel
                      ? "shadow-[0_0_26px_-4px_rgba(248,196,213,0.75)] ring-1 ring-[#F8C4D5]"
                      : "group-hover:border-[#F8C4D5]/60"
                  }`}
                  style={{ height: heightFor(t) }}
                >
                  <span
                    className={`shrink-0 font-display font-semibold tabular-nums leading-none ${
                      podium ? "text-sm sm:text-base" : "text-xs"
                    } ${isSel || first ? "text-[#F8C4D5]" : "text-sand"}`}
                  >
                    {t.rank}
                  </span>
                  <span
                    className={`mt-1.5 min-h-0 flex-1 truncate font-display text-[10px] sm:text-[11px] [writing-mode:vertical-rl] ${
                      isSel ? "text-[#F8C4D5]" : "text-sand/85"
                    }`}
                  >
                    {t.name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#F8C4D5]/70 to-transparent" />
      </div>
    </section>
  );
}

export default function LeaderboardContent({
  showPreScreeningLink = true,
  compact = false,
}) {
  const { teams, maxFlags, maxScore, dates, venue } = finaleLeaderboard;
  const [selected, setSelected] = useState(teams[0]);

  return (
    <div className="w-full">
      <header className="lb-head flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.24em] text-[#F8C4D5]">
            <span className="h-px w-6 bg-[#F8C4D5]/70" />
            Grand Finale · {dates} · {venue}
          </p>
          <h2
            className={`mt-1 bg-gradient-to-r from-sand via-[#F8C4D5] to-sand bg-clip-text font-pricedown lowercase leading-[0.88] tracking-wide text-transparent ${
              compact
                ? "text-[10vw] sm:text-5xl lg:text-[3.3rem]"
                : "text-5xl sm:text-7xl"
            }`}
          >
            Top 10 Leaderboard
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono-ui text-[11px] text-sand backdrop-blur-md">
            <span className="text-cyan">{maxFlags}</span> Challenges
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono-ui text-[11px] text-sand backdrop-blur-md">
            <span className="text-[#F8C4D5]">{maxScore}</span> Max Pts
          </span>
          {showPreScreeningLink && (
            <Link
              href="/pre-screening/results"
              className="inline-flex items-center gap-1 rounded-full border border-[#F8C4D5]/35 bg-[#F8C4D5]/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.14em] text-[#F8C4D5] transition-colors hover:bg-[#F8C4D5]/20"
            >
              Pre-Screening
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </header>

      <div className="mt-3.5 sm:mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]">
        {/* LEFT: Full Top 10 Standings */}
        <section
          aria-label="Official Top 10 Standings"
          className="lb-table relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#F8C4D5]/55 before:to-transparent"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-display text-[9px] uppercase tracking-[0.2em] text-sand-dim">
            <div className="flex items-center gap-3.5">
              <span className="w-7 text-center">Rank</span>
              <span>Team</span>
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <span className="hidden xs:inline">Flags</span>
              <span className="w-20 text-right">Score</span>
            </div>
          </div>

          <ul className="divide-y divide-white/[0.06]">
            {teams.map((team) => {
              const isSel = selected?.rank === team.rank;
              const isTop3 = team.rank <= 3;

              return (
                <li key={team.rank} className="lb-row">
                  <button
                    type="button"
                    onClick={() => setSelected(team)}
                    aria-pressed={isSel}
                    className={`group relative flex w-full items-center justify-between gap-3 px-4 text-left transition-all duration-200 ${
                      compact ? "py-1.5 sm:py-[7px]" : "py-2.5"
                    } ${
                      isSel
                        ? "bg-[#F8C4D5]/[0.12]"
                        : "hover:bg-white/[0.05]"
                    }`}
                  >
                    <span
                      className={`absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-[#F8C4D5] transition-opacity ${
                        isSel ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                      }`}
                    />

                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-6 w-7 shrink-0 items-center justify-center rounded-lg font-mono-ui text-xs font-semibold tabular-nums ${
                          team.rank === 1
                            ? "bg-[#F8C4D5] text-[#493451]"
                            : isTop3
                              ? "bg-[#F8C4D5]/15 text-[#F8C4D5]"
                              : "text-sand/60"
                        }`}
                      >
                        {padRank(team.rank)}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate font-display text-xs sm:text-[13px] text-[#F5EAD8] group-hover:text-white">
                          {team.name}
                        </p>
                        <p className="font-mono-ui text-[9px] sm:text-[10px] text-sand-dim/75">
                          Last flag · {team.shortTime} IST
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                      <span className="hidden xs:inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-ui text-[10px] tabular-nums text-cyan/90">
                        {team.flags}/{maxFlags}
                      </span>

                      <div className="w-20 text-right">
                        <span
                          className={`font-mono-ui text-xs sm:text-sm font-medium tabular-nums ${
                            isSel || isTop3 ? "text-[#F8C4D5]" : "text-[#F5EAD8]"
                          }`}
                        >
                          {team.score.toLocaleString("en-US")}
                        </span>
                        <span className="block font-mono-ui text-[9px] tabular-nums text-sand-dim/75">
                          / {maxScore}
                        </span>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-1.5 font-mono-ui text-[9px] sm:text-[10px] text-sand-dim/75">
            <span>Ties broken by earlier last-flag time (IST)</span>
            <span className="text-[#F8C4D5]/80">11/22/2026</span>
          </div>
        </section>

        {/* RIGHT: Spotlight + Skyline Chart */}
        <div className="order-first flex flex-col gap-3 lg:order-none">
          <SelectedSpotlight
            team={selected}
            teams={teams}
            maxFlags={maxFlags}
            maxScore={maxScore}
            onSelect={setSelected}
            compact={compact}
          />
          <SkylineChart
            teams={teams}
            selected={selected}
            onSelect={setSelected}
            compact={compact}
          />
        </div>
      </div>
    </div>
  );
}
