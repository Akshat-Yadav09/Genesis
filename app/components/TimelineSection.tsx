"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import { sounds } from "../lib/sound";
import { createTimelineParticles } from "../lib/timelineParticles";

const stages = [
  {
    step: "01",
    title: "Registration",
    sub: "Unstop & IndieConnect",
    asset: "/landing-pages/optimized/stage-registration.3bd162aafaea.svg",
    backAsset: "/landing-pages/optimized/stage-registration.3bd162aafaea.svg",
    staticBack: true,
    side: "left",
    details: ["Platforms: Unstop & IndieConnect", "Opening date: To be announced", "Closing date: To be announced"],
  },
  {
    step: "02",
    title: "Round 1 — Online",
    sub: "Online Tournament",
    asset: "/landing-pages/optimized/stage-round1.1d2b10a1fe19.svg",
    backAsset: "/landing-pages/timeline/stages/event-special-2.png",
    staticBack: false,
    side: "right",
    details: ["Format: Online", "Start date: 2 Feb 2027", "End date: 20 Feb 2027"],
  },
  {
    step: "03",
    title: "Round 2 — Offline",
    sub: "Offline Showdown",
    asset: "/landing-pages/optimized/stage-round2.379a90ddf99c.svg",
    backAsset: "/landing-pages/timeline/stages/event-special-1.png",
    staticBack: false,
    side: "left",
    details: ["Format: Offline", "Dates: 5–6 March 2027", "Venue: Army Institute of Technology, Pune"],
  },
  {
    step: "04",
    title: "Results",
    sub: "Grand Champions",
    asset: "/landing-pages/optimized/stage-result.645c6526be1e.svg",
    backAsset: "/landing-pages/optimized/stage-result.645c6526be1e.svg",
    staticBack: true,
    side: "right",
    details: ["Announcement date: To be announced", "Additional details: To be announced"],
  },
] as const;

type TimelineSectionProps = {
  scrollContainerRef: RefObject<HTMLDivElement | null>;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function TimelineSection({ scrollContainerRef }: TimelineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const journey = journeyRef.current;
    const track = trackRef.current;
    const canvas = particlesRef.current;
    const scroller = scrollContainerRef.current;

    if (!section || !journey || !track || !scroller) return;

    const markers = Array.from(
      journey.querySelectorAll<HTMLElement>(".genesis-timeline-marker"),
    );
    const stageElements = Array.from(
      journey.querySelectorAll<HTMLElement>(".genesis-timeline-stage"),
    );

    if (markers.length !== stages.length || stageElements.length !== stages.length) return;

    track.dataset.runtime = "golden-journey-v1";

    let markerCenters: number[] = [];
    let firstMarkerY = 0;
    let lastMarkerY = 0;
    let frame = 0;
    let scrollPending = false;
    let resizePending = false;

    const updateProgress = () => {
      if (markerCenters.length !== markers.length || lastMarkerY <= firstMarkerY) return;

      const activationY = scroller.scrollTop + scroller.clientHeight * 0.58;
      const progress = clamp(
        (activationY - firstMarkerY) / (lastMarkerY - firstMarkerY),
        0,
        1,
      );
      const percent = `${(progress * 100).toFixed(3)}%`;

      track.style.setProperty("--timeline-progress", percent);
      track.style.setProperty("--timeline-light-opacity", "1");
      track.dataset.progress = progress.toFixed(4);

      const thresholds = markerCenters.map((center) =>
        clamp((center - firstMarkerY) / (lastMarkerY - firstMarkerY), 0, 1),
      );
      const currentStage = thresholds.reduce(
        (current, threshold, index) => (progress >= threshold ? index : current),
        0,
      );

      markers.forEach((marker, index) => {
        const reached = progress >= thresholds[index] - 0.002;

        marker.classList.toggle("is-reached", reached);
        marker.classList.toggle("is-current", index === currentStage);
        stageElements[index].classList.toggle("is-revealed", activationY >= markerCenters[index]);
      });
    };

    const measureGeometry = () => {
      const journeyRect = journey.getBoundingClientRect();
      const scrollerRect = scroller.getBoundingClientRect();
      markerCenters = markers.map((marker) => {
        const rect = marker.getBoundingClientRect();
        return scroller.scrollTop + rect.top + rect.height / 2 - scrollerRect.top;
      });
      firstMarkerY = markerCenters[0];
      lastMarkerY = markerCenters[markerCenters.length - 1];

      const firstRect = markers[0].getBoundingClientRect();
      const trackTop = firstRect.top + firstRect.height / 2 - journeyRect.top;

      track.style.top = `${trackTop}px`;
      track.style.bottom = "auto";
      track.style.height = `${Math.max(1, lastMarkerY - firstMarkerY)}px`;
    };

    measureGeometry();
    updateProgress();
    const particles = canvas ? createTimelineParticles(canvas, track, scroller) : null;

    const scheduleFrame = () => {
      if (frame) return;
      frame = window.requestAnimationFrame((timestamp) => {
        frame = 0;
        if (resizePending) {
          resizePending = false;
          measureGeometry();
        }
        if (scrollPending) {
          scrollPending = false;
          particles?.onScroll(scroller.scrollTop, timestamp);
        }
        updateProgress();
      });
    };

    const scheduleUpdate = () => {
      scrollPending = true;
      scheduleFrame();
    };

    const handleResize = () => {
      resizePending = true;
      scheduleFrame();
    };

    scroller.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(journey);

    return () => {
      scroller.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      particles?.destroy();
    };
  }, [scrollContainerRef]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    sounds.playClick();
    e.currentTarget.classList.toggle("is-user-flipped");
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      sounds.playClick();
      e.currentTarget.classList.toggle("is-user-flipped");
    }
  };

  return (
    <section ref={sectionRef} id="timeline" className="genesis-timeline relative w-full overflow-x-clip overflow-y-visible bg-[#030015] text-white" aria-labelledby="timeline-heading">
      <div className="absolute inset-0 overflow-clip rounded-[inherit] pointer-events-none">
        <div className="hidden lg:block sticky top-0 h-screen w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src="/landing-pages/optimized/timeline-arena-4k-desktop.06b340f33713.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#030015]/15 via-[#030015]/20 to-[#030015]/50"
            aria-hidden="true"
          />
        </div>
        <div className="lg:hidden relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src="/landing-pages/optimized/timeline-arena-mobile-lossless.3ca1bf4898fc.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#030015]/15 via-[#030015]/20 to-[#030015]/55"
            aria-hidden="true"
          />
        </div>
      </div>

      <header className="relative z-10 flex justify-center px-4">
        <h2 id="timeline-heading" className="sr-only">Timeline</h2>
        <div className="relative flex items-center justify-center">
          <img loading="lazy" decoding="async" src="/landing-pages/timeline/backgrounds/heading-banner.svg" alt="" className="h-12 w-auto sm:h-14 md:h-16" />
          <img loading="lazy" decoding="async" src="/landing-pages/timeline/ui/heading-text.svg" alt="" className="absolute h-6 w-auto translate-y-[4px] sm:h-7 md:h-8" />
        </div>
      </header>

      <div ref={journeyRef} className="genesis-timeline-journey relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 sm:px-8 sm:pb-28">
        <div ref={trackRef} className="genesis-timeline-track" data-runtime="golden-journey-v1" aria-hidden="true">
          <div className="genesis-timeline-progress-fill" />
          <canvas ref={particlesRef} className="genesis-timeline-particles" aria-hidden="true" />
          <div className="genesis-timeline-traveling-light" />
        </div>
        <div className="genesis-timeline-stages">
          {stages.map((stage) => (
            <article
              key={stage.step}
              className={`genesis-timeline-stage genesis-timeline-stage-${stage.side}${stage.staticBack ? " genesis-timeline-stage-static-back" : ""}`}
            >
              <div
                className={`genesis-timeline-card${stage.staticBack ? " genesis-timeline-card-static-back" : ""}`}
                role={stage.staticBack ? undefined : "button"}
                tabIndex={stage.staticBack ? undefined : 0}
                aria-label={stage.staticBack ? undefined : `Stage ${stage.step}: ${stage.title} flash card. Click to flip.`}
                onClick={stage.staticBack ? undefined : handleCardClick}
                onKeyDown={stage.staticBack ? undefined : handleCardKeyDown}
              >
                <div className="genesis-timeline-card-inner">
                  <div className="genesis-timeline-card-front">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={stage.asset}
                      alt={`${stage.title} Stage Card`}
                      draggable={false}
                    />
                  </div>
                  <div className="genesis-timeline-card-back">
                    <Image
                      loading="lazy"
                      src={stage.backAsset}
                      alt={`Stage ${stage.step}: ${stage.title} Details`}
                      width={1100}
                      height={1664}
                      sizes="(max-width: 767px) 42vw, (max-width: 1364px) 22vw, 300px"
                      draggable={false}
                    />
                    <div className="sr-only">
                      <span className="genesis-timeline-card-step">STAGE {stage.step}</span>
                      <h3>{stage.title}</h3>
                      <p className="genesis-timeline-card-subtitle">{stage.sub}</p>
                      <div className="genesis-timeline-card-details">
                        {stage.details.map((detail) => <p key={detail}>{detail}</p>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="genesis-timeline-marker">
                <img loading="lazy" decoding="async"
                  className="genesis-timeline-marker-art"
                  src={`/landing-pages/timeline/markers/genesis-milestone-${stage.step}.svg`}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
