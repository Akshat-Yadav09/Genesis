"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const SPONSOR_CARDS = [
  { name: "GDAI", image: "Event.png", width: 306, height: 194, crop: [90, 104, 114, 66] },
  { name: "GameDoora", image: "/sponsors/gamedoora.png", width: 370, height: 70 },
  { name: "Zimension", image: "Event%20(2).png", width: 306, height: 198, crop: [30, 106, 238, 60] },
  { name: "Gamer2Maker", image: "Event%20(3).png", width: 1220, height: 719, crop: [350, 433, 488, 208], darkInk: true },
  { name: "Parody Studios", image: "Event%20(4).png", width: 305, height: 195, crop: [108, 104, 104, 66] },
  { name: "The Pune GDC", image: "Event%20(5).png", width: 305, height: 203, crop: [91, 104, 124, 66] },
] as const;

function SponsorCards() {
  return SPONSOR_CARDS.map((card) => (
    <li key={card.name} className="genesis-sponsor-flip-card relative aspect-[320/180] w-full cursor-default!">
      <div className="genesis-sponsor-flip-inner flex items-center justify-center rounded-xl border border-indigo-300/35 bg-[#050315] shadow-[inset_0_1px_0_#43317d,0_6px_14px_#060318]">
        {"crop" in card ? (
          <CroppedSponsorLogo card={card} />
        ) : (
          <Image
            src={card.image}
            alt={card.name}
            width={card.width}
            height={card.height}
            className="w-[72%] object-contain"
            loading="lazy"
          />
        )}
      </div>
    </li>
  ));
}

type CroppedSponsor = Extract<(typeof SPONSOR_CARDS)[number], { crop: readonly number[] }>;

function CroppedSponsorLogo({ card }: { card: CroppedSponsor }) {
  const [x, y, width, height] = card.crop;

  return (
    <svg
      role="img"
      aria-label={card.name}
      viewBox={`0 0 ${width} ${height}`}
      className="block h-[57%] w-[76%] mix-blend-screen"
    >
      {/* Clip inside the viewBox to exclude headers and badges from the export. */}
      <svg width={width} height={height} viewBox={`${x} ${y} ${width} ${height}`} overflow="hidden">
        <image
          href={`/landing-pages/sponsors/cards/${card.image}`}
          width={card.width}
          height={card.height}
          className={"darkInk" in card ? "invert hue-rotate-180" : undefined}
        />
      </svg>
    </svg>
  );
}

export default function SponsorsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scroller = section?.closest<HTMLElement>("main");
    if (!section || !scroller) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateCards = () => {
      frame = 0;

      const scrollerRect = scroller.getBoundingClientRect();
      const activationY = scroller.scrollTop + scroller.clientHeight * 0.68;
      const cards = section.querySelectorAll<HTMLElement>(".genesis-sponsor-flip-card");

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cardCenter =
            scroller.scrollTop + rect.top + rect.height / 2 - scrollerRect.top;
          // Keep reveal state tied to the scroll position: reverse scrolling hides
          // cards again, so crossing the line on the next pass replays the reveal.
          card.classList.toggle("is-revealed", reducedMotion.matches || activationY >= cardCenter);
        }
      });
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateCards);
    };

    // Activate the flip-ready class after hydration
    section.classList.add("genesis-sponsors-flip-ready");
    scroller.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(section);

    // Initial check
    updateCards();

    return () => {
      scroller.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sponsors"
      aria-labelledby="event-partners-heading"
      className="genesis-sponsors relative w-full max-w-full min-h-screen flex flex-col items-center justify-between overflow-x-hidden overflow-y-visible select-none bg-[#030015] py-4 sm:py-6 md:py-8"
      style={{
        background: "radial-gradient(ellipse at 50% 30%, #150a3c 0%, #0c0424 45%, #030014 100%)",
        minHeight: "100vh",
        paddingLeft: "clamp(16px, 4vw, 32px)",
        paddingRight: "clamp(16px, 4vw, 32px)",
        boxSizing: "border-box",
      }}
    >
      {/* ── Background Cosmic Texture ─────────────────────── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <Image
          src="/landing-pages/sponsors/backgrounds/cosmic-brawl-stars-pattern-hd.webp"
          alt="Cosmic Brawl Stars Pattern"
          fill
          sizes="100vw"
          className="object-cover opacity-85 mix-blend-screen select-none pointer-events-none"
          loading="lazy"
          decoding="async"
        />
        {/* Soft vignette overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,0,21,0.3)_60%,rgba(3,0,21,0.8)_100%)] pointer-events-none" />
        {/* Subtle Edge Transitions: Visual continuity between Prize Pool above and FAQs below */}
        <div className="absolute top-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-b from-[#030015] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-t from-[#030015] to-transparent pointer-events-none" />
      </div>

      {/* ── Content Centering Container ───────────────────── */}
      <div className="relative z-10 w-full max-w-[1440px] flex flex-col items-center flex-grow justify-between">

        {/* ── 1. Top SPONSORS Header ──────────────────────── */}
        <header className="relative w-full flex items-center justify-center gap-2 sm:gap-4 md:gap-5 pt-1 pb-3 sm:pb-5 md:pb-6">
          {/* Crown Left with Pop-out Animation */}
          <div className="relative w-[32px] h-[42px] sm:w-[56px] sm:h-[72px] md:w-[68px] md:h-[86px] flex-shrink-0 animate-icon-pop-crown transition-transform duration-200 hover:scale-110 active:scale-95 cursor-default">
            <Image
              src="/landing-pages/sponsors/ui/header-crown.svg"
              alt="Genesis Crown"
              fill
              className="object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] drop-shadow-[0_0_12px_rgba(234,179,8,0.4)]"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Event Partner Title Center */}
          <h2 id="event-partners-heading" className="relative aspect-[437/51] w-full min-w-0 max-w-[437px] flex-1 drop-shadow-[0_6px_16px_rgba(0,0,0,0.8)]">
            <Image
              src="/landing-pages/sponsors/cards/EVENT%20PARTNER.png"
              alt="Event Partner"
              fill
              sizes="(max-width: 639px) calc(100vw - 132px), (max-width: 1023px) 55vw, 437px"
              className="object-contain"
              loading="lazy"
              decoding="async"
            />
          </h2>

          {/* Gems Box Right with Pop-out Animation */}
          <div className="relative w-[52px] h-[42px] sm:w-[98px] sm:h-[78px] md:w-[124px] md:h-[100px] flex-shrink-0 animate-icon-pop-gems transition-transform duration-200 hover:scale-110 active:scale-95 cursor-default">
            <Image
              src="/landing-pages/sponsors/ui/header-gems.svg"
              alt="Gems and Credits Box"
              fill
              className="object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] drop-shadow-[0_0_14px_rgba(6,182,212,0.45)]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </header>

        {/* ── 2. Main Sponsors Stage (Centered Normal Sponsors Board) ── */}
        <div className="w-full flex flex-col items-center justify-center pb-6 sm:pb-8 flex-grow">

          {/* DESKTOP & LAPTOP: Console Frame with 3-col × 2-row Grid */}
          <div className="hidden lg:flex relative w-full max-w-[880px] xl:max-w-[1000px] aspect-[947/404] flex-shrink-0 flex-col items-center justify-center my-auto">
            {/* Console frame. */}
            <div className="absolute inset-0 pointer-events-none z-1">
              <Image
                src="/landing-pages/sponsors/ui/console-frame-empty.svg"
                alt=""
                aria-hidden="true"
                fill
                className="object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
                loading="lazy"
                decoding="async"
              />
            </div>


            <ul className="relative z-3 mt-[5%] grid h-[80%] w-[95%] grid-cols-3 grid-rows-2 gap-3 px-3 lg:[&>li]:aspect-auto">
              <SponsorCards />
            </ul>
          </div>

          <ul className="hidden w-full max-w-[680px] grid-cols-3 gap-4 md:grid lg:hidden">
            <SponsorCards />
          </ul>

          <div className="mt-3 flex w-full flex-col items-center md:hidden">
            <ul className="flex w-[90%] max-w-[340px] flex-col gap-4 py-3 sm:gap-5">
              <SponsorCards />
            </ul>

            <div className="relative w-full max-w-[480px] flex justify-end px-4 sm:px-6 pt-1 pb-2 pointer-events-none">
              <div
                className="relative w-[clamp(110px,32vw,155px)] aspect-[245/300] animate-spike-pop select-none"
                style={{
                  filter: "drop-shadow(0 0 22px rgba(34, 211, 238, 0.55)) drop-shadow(0 14px 28px rgba(0, 0, 0, 0.9))",
                }}
                aria-hidden="true"
              >
                <Image
                  src="/landing-pages/sponsors/ui/shadow-spike.svg"
                  alt=""
                  fill
                  sizes="(max-width: 767px) 32vw, 155px"
                  className="object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ── 3. Bottom-Right Character Decoration: Shadow Spike (Popping Out, Non-Clickable) ──────── */}
      <div
        className="hidden md:block absolute right-2 sm:right-4 md:right-8 lg:right-10 w-[155px] h-[190px] sm:w-[185px] sm:h-[227px] md:w-[215px] md:h-[264px] lg:w-[245px] lg:h-[300px] pointer-events-none z-30 animate-spike-pop select-none"
        style={{
          bottom: "clamp(70px, 9vw, 120px)",
          filter: "drop-shadow(0 0 22px rgba(34, 211, 238, 0.55)) drop-shadow(0 14px 28px rgba(0, 0, 0, 0.9))",
        }}
        aria-hidden="true"
      >
        <Image
          src="/landing-pages/sponsors/ui/shadow-spike.svg"
          alt="Shadow Spike"
          fill
          className="object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
