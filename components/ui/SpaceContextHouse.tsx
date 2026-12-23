"use client";

/**
 * House-drawing recap for a single job-type page: same HouseCrossSection as
 * the home page's "Every Space Is Different", opened to this page's own
 * room, but still interactive so a visitor can preview another space
 * without leaving the page.
 */

import { useState } from "react";
import HouseCrossSection from "@/components/ui/HouseCrossSection";
import { HOUSE_ZONES } from "@/lib/houseZones";

export default function SpaceContextHouse({ initialZoneId }: { initialZoneId: string }) {
  const initialIndex = Math.max(
    0,
    HOUSE_ZONES.findIndex((zone) => zone.id === initialZoneId)
  );
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [animated, setAnimated] = useState(true);

  const select = (index: number, opts: { fromKeyboard?: boolean } = {}) => {
    setAnimated(!opts.fromKeyboard);
    setActiveIndex(index);
  };

  return <HouseCrossSection activeIndex={activeIndex} onSelect={select} animated={animated} />;
}
