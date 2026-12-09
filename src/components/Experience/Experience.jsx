"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Preloader from "@/components/Preloader";
import IntroScene from "./IntroScene";
import AboutScene from "./AboutScene";
import LeaderboardScene from "./LeaderboardScene";
import HighlightsScene from "./HighlightsScene";
import SponsorsScene from "./SponsorsScene";
import StoryScene from "./StoryScene";
import FinalScene from "./FinalScene";
import { useSceneController } from "@/hooks/useSceneController";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { runSceneTransition } from "@/animations/sceneTransitions";
import { scenes } from "@/data/eventData";
import Navbar from "@/components/Navbar";

const SCENE_COUNT = scenes.length;
const LEADERBOARD_INDEX = scenes.findIndex((s) => s.id === "leaderboard");
const SPONSORS_INDEX = scenes.findIndex((s) => s.id === "sponsors");

export default function Experience() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  // Ignore navigation input until the first scene has fully entered.
  const [hasEntered, setHasEntered] = useState(false);
  const reduced = useReducedMotion();
  const { activeIndex, direction, isAnimating, goTo, next, releaseLock } =
    useSceneController(SCENE_COUNT, hasEntered);

  const introRef = useRef(null);
  const aboutRef = useRef(null);
  const leaderboardRef = useRef(null);
  const highlightsRef = useRef(null);
  const sponsorsRef = useRef(null);
  const storyRef = useRef(null);
  const finalRef = useRef(null);
  const sceneRefList = [
    introRef,
    aboutRef,
    leaderboardRef,
    highlightsRef,
    sponsorsRef,
    storyRef,
    finalRef,
  ];

  const prevIndexRef = useRef(0);
  const hasEnteredRef = useRef(false);

  // Reveal the first scene once the preloader finishes (simple fade, no wipe).
  useEffect(() => {
    if (!preloaderDone || hasEnteredRef.current) return;
    const first = introRef.current;
    if (!first) return;

    gsap.set(first, {
      autoAlpha: 0,
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1.06,
      filter: "blur(6px)",
    });
    gsap.to(first, {
      autoAlpha: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: 1.1,
      ease: "power3.out",
      onComplete: () => {
        hasEnteredRef.current = true;
        setHasEntered(true);
      },
    });
  }, [preloaderDone]);

  // Run the wipe transition whenever activeIndex changes after the initial entrance.
  useEffect(() => {
    if (!hasEnteredRef.current) {
      prevIndexRef.current = activeIndex;
      return;
    }
    if (prevIndexRef.current === activeIndex) return;

    const outgoingEl = sceneRefList[prevIndexRef.current].current;
    const incomingEl = sceneRefList[activeIndex].current;
    prevIndexRef.current = activeIndex;

    runSceneTransition({
      outgoingEl,
      incomingEl,
      direction,
      reduced,
      onComplete: releaseLock,
    });
    // sceneRefList holds stable ref objects (re-created each render, but
    // `.current` always points at the live node) — intentionally omitted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, direction, reduced, releaseLock]);

  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-ink">
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}
      <IntroScene
        ref={introRef}
        isActive={activeIndex === 0}
        onEnter={next}
        onViewLeaderboard={() => goTo(LEADERBOARD_INDEX, 1)}
        reduced={reduced}
      />
      <AboutScene ref={aboutRef} isActive={activeIndex === 1} />
      <LeaderboardScene
        ref={leaderboardRef}
        isActive={activeIndex === 2}
        reduced={reduced}
      />
      <HighlightsScene ref={highlightsRef} isActive={activeIndex === 3} />
      <SponsorsScene
        ref={sponsorsRef}
        isActive={activeIndex === 4}
        reduced={reduced}
      />
      <StoryScene ref={storyRef} isActive={activeIndex === 5} />
      <FinalScene
        ref={finalRef}
        isActive={activeIndex === 6}
        onViewLeaderboard={() => goTo(LEADERBOARD_INDEX, -1)}
        onViewSponsors={() => goTo(SPONSORS_INDEX, -1)}
      />
      {preloaderDone && (
        <Navbar
          activeIndex={activeIndex}
          onNavigate={goTo}
          isAnimating={isAnimating}
        />
      )}
    </div>
  );
}
