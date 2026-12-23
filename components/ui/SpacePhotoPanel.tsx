"use client";

/**
 * Full-height photo panel for the "Every Space Is Different" section —
 * pairs with HouseCrossSection. Switching rooms crossfades through a blur,
 * adapted from the Kopp "thumbnail strip" effect (kopp-sections.js /
 * kopp.css .kp-ts-shot): every photo stays mounted and only its `is-on`
 * class toggles, so the transition never hard-cuts. Clicking a thumbnail
 * here calls the same onSelect the house drawing uses, so either control
 * selects the same room.
 *
 * No real job photography exists yet (nothing under /public/spaces besides
 * these placeholders) — each entry points at a clearly labeled placeholder
 * SVG, not a stand-in photo, per CLAUDE.md's rule against stock imagery.
 * Swap SPACE_PHOTOS values for real clean/dry room photos as they land.
 */

import { HOUSE_ZONES } from "@/lib/houseZones";

const SPACE_PHOTOS: Record<string, { src: string; alt: string }> = {
  "basement-mold-removal": {
    src: "/spaces/basement.svg",
    alt: "Placeholder — a clean, dry finished basement. Replace with a real job photo.",
  },
  "attic-mold-removal": {
    src: "/spaces/attic.svg",
    alt: "Placeholder — a clean, dry attic space. Replace with a real job photo.",
  },
  "crawlspace-mold-removal": {
    src: "/spaces/crawlspace.svg",
    alt: "Placeholder — a clean, dry crawlspace. Replace with a real job photo.",
  },
  "bathroom-mold-removal": {
    src: "/spaces/bathroom.svg",
    alt: "Placeholder — a clean, dry bathroom. Replace with a real job photo.",
  },
  "hvac-mold-cleaning": {
    src: "/spaces/hvac.svg",
    alt: "Placeholder — clean ductwork and HVAC components. Replace with a real job photo.",
  },
};

type SpacePhotoPanelProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function SpacePhotoPanel({ activeIndex, onSelect }: SpacePhotoPanelProps) {
  return (
    <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-line bg-canvas-deep shadow-soft lg:min-h-0">
      {HOUSE_ZONES.map((zone, i) => {
        const photo = SPACE_PHOTOS[zone.id];
        return (
          <img
            key={zone.id}
            src={photo.src}
            alt={i === activeIndex ? photo.alt : ""}
            aria-hidden={i !== activeIndex}
            className={`space-photo absolute inset-0 h-full w-full object-cover ${i === activeIndex ? "is-on" : ""}`}
          />
        );
      })}

      {/* Thumbnail strip — selecting one does exactly what clicking the room
          in the house drawing does: calls onSelect with that room's index. */}
      <div className="absolute bottom-3 right-3 z-10 flex gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2">
        {HOUSE_ZONES.map((zone, i) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Show ${zone.label}`}
            aria-current={i === activeIndex ? "true" : undefined}
            className={`tap-target-44 press-scale h-9 w-9 shrink-0 overflow-hidden rounded-[8px] transition-opacity duration-150 sm:h-11 sm:w-11 ${
              i === activeIndex ? "opacity-100 outline outline-2 outline-offset-2 outline-accent" : "opacity-55 hover:opacity-85"
            }`}
          >
            <img src={SPACE_PHOTOS[zone.id].src} alt="" aria-hidden className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
