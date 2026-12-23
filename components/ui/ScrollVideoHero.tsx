"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import ParticleField from "@/components/ui/ParticleField";

type ScrollVideoHeroProps = {
  videoSrc: string;
  posterSrc: string;
  fallbackImageSrc: string;
  fallbackImageAlt: string;
  headline: ReactNode;
  paragraph: ReactNode;
  ctas: ReactNode;
};

type Mode = "static" | "video" | "reduced";

const SCRUB_END = 0.9; // progress 0–0.9 maps to video time 0–duration; 0.9–1 holds the final frame.
const EASE = 0.12; // lerp factor for the eased progress value.

// The room turns bright over the back half of the scrub. The copy inks in
// first, while the left-side veil is still fully dark behind it (so the
// white-to-ink crossfade never sits as gray-on-pale-wall); only once the
// text is solid ink does the veil itself clear, uncovering the bright room.
const INK_START = 0.68;
const INK_END = 0.82;
const VEIL_START = 0.82;
const VEIL_END = 0.96;

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

/** Crossfades the copy from white (on the dark basement) to ink (on the bright finished room). */
function applyInk(el: HTMLElement | null, p: number) {
  if (!el) return;
  const t = clamp01((p - INK_START) / (INK_END - INK_START));
  el.style.color = `color-mix(in srgb, var(--ink) ${t * 100}%, white)`;
  el.style.textShadow = `0 1px 8px rgba(0,0,0,${0.5 * (1 - t)})`;
}

/** Fades the left-side dark veil out only after the copy has already finished inking in. */
function applyVeil(el: HTMLElement | null, p: number) {
  if (!el) return;
  const t = clamp01((p - VEIL_START) / (VEIL_END - VEIL_START));
  el.style.opacity = String(1 - t);
}

export default function ScrollVideoHero({
  videoSrc,
  posterSrc,
  fallbackImageSrc,
  fallbackImageAlt,
  headline,
  paragraph,
  ctas,
}: ScrollVideoHeroProps) {
  const [mode, setMode] = useState<Mode>("static");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  // Decide static / video / reduced-motion once on mount (and on breakpoint
  // or motion-preference changes) — never during SSR, so the first paint
  // always matches the safe static fallback.
  useEffect(() => {
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 767px)");

    const update = () => {
      if (reduceMq.matches) setMode("reduced");
      else if (mobileMq.matches) setMode("static");
      else setMode("video");
    };

    update();
    reduceMq.addEventListener("change", update);
    mobileMq.addEventListener("change", update);
    return () => {
      reduceMq.removeEventListener("change", update);
      mobileMq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (mode !== "video") return;

    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    let rafId: number;

    const tick = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const target = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;

      const current = progressRef.current;
      const next = Math.abs(target - current) < 0.0006 ? target : current + (target - current) * EASE;
      progressRef.current = next;

      if (video.duration && isFinite(video.duration)) {
        const videoProgress = Math.min(1, next / SCRUB_END);
        video.currentTime = videoProgress * video.duration;
      }

      // Headline, paragraph and CTA are all on from the first frame and stay —
      // only their color crosses from white to ink as the room brightens.
      applyInk(copyColRef.current, next);
      applyVeil(veilRef.current, next);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mode]);

  // iOS refuses to seek a video that hasn't been primed with a play/pause.
  const primeForIOS = () => {
    const video = videoRef.current;
    if (!video) return;
    video
      .play()
      .then(() => video.pause())
      .catch(() => {});
  };

  if (mode === "reduced") {
    return (
      <section id="hero" className="relative overflow-hidden bg-canvas">
        <div className="relative h-[70vh] min-h-[560px] w-full">
          <Image src={posterSrc} alt={fallbackImageAlt} fill priority sizes="100vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/35 to-transparent" />
          <div className="relative z-10 flex h-full max-w-[40%] min-w-[280px] flex-col justify-end px-[clamp(1.25rem,4vw,3rem)] pb-16 lg:pb-24">
            <div className="text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]">{headline}</div>
            <div className="mt-6 text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">{paragraph}</div>
            <div className="mt-8">{ctas}</div>
          </div>
        </div>
      </section>
    );
  }

  if (mode === "static") {
    return (
      <section id="hero" className="relative -mt-20 overflow-hidden bg-canvas pt-32 pb-16 lg:pb-24">
        <ParticleField />
        <div className="relative z-10 grid gap-10 px-[clamp(1.25rem,4vw,3rem)] lg:grid-cols-[minmax(0,540px)_1fr] lg:items-center lg:gap-12 lg:pr-0">
          <div>
            <div className="hero-line text-ink">{headline}</div>
            <div className="hero-line mt-6 text-ink-soft" style={{ animationDelay: "120ms" }}>
              {paragraph}
            </div>
            <div className="hero-line mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ animationDelay: "180ms" }}>
              {ctas}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft lg:aspect-auto lg:h-[560px] lg:rounded-l-card lg:rounded-r-none">
            <Image
              src={fallbackImageSrc}
              alt={fallbackImageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="hero-photo object-cover"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="hero" ref={wrapperRef} className="relative -mt-20 h-[400vh] bg-canvas">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={primeForIOS}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Dark veil on the left only, flat across the whole copy column so the white→ink
            crossfade never sits as gray-on-pale-wall, then fading out once the text is ink. */}
        <div
          ref={veilRef}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(13,27,24,0.72) 0%, rgba(13,27,24,0.72) 42%, transparent 72%)",
          }}
        />
        <div
          ref={copyColRef}
          className="relative z-10 flex h-full max-w-[40%] min-w-[300px] flex-col justify-end px-[clamp(1.25rem,4vw,3rem)] pb-16 text-white lg:pb-24"
        >
          <div ref={headlineRef}>{headline}</div>
          <div ref={paragraphRef} className="mt-6 opacity-90">
            {paragraph}
          </div>
          <div ref={ctasRef} className="mt-8">
            {ctas}
          </div>
        </div>
      </div>
    </section>
  );
}
