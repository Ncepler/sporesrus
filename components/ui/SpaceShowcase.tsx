"use client";

/**
 * "Every Space Is Different" — pairs the house cross-section drawing with a
 * full-height photo of the selected room (components/ui/SpacePhotoPanel.tsx).
 * Holds the one piece of shared state (which room is active) so either
 * control — a room in the drawing, a tab, or a photo thumbnail — selects
 * the same room everywhere.
 */

import { useState } from "react";
import HouseCrossSection from "@/components/ui/HouseCrossSection";
import SpacePhotoPanel from "@/components/ui/SpacePhotoPanel";

export default function SpaceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animated, setAnimated] = useState(true);

  const select = (index: number, opts: { fromKeyboard?: boolean } = {}) => {
    setAnimated(!opts.fromKeyboard);
    setActiveIndex(index);
  };

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-[2fr_1fr] lg:items-stretch">
      <HouseCrossSection activeIndex={activeIndex} onSelect={select} animated={animated} />
      <SpacePhotoPanel activeIndex={activeIndex} onSelect={select} />
    </div>
  );
}
