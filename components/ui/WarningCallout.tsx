import type { ReactNode } from "react";

/**
 * Spore-tinted callout for the one or two places /mold-and-your-health
 * needs a hazard-adjacent note ("if you're experiencing X, talk to a
 * doctor" / "if you see visible growth, schedule an inspection").
 * Deliberately contained, never full-bleed, never styled to alarm.
 */
export default function WarningCallout({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-card border-l-4 border-spore bg-spore/[0.06] p-6">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="mt-0.5 shrink-0 text-spore"
      >
        <path
          d="M12 4.5 21 19.5H3L12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 10v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="16.8" r="0.9" fill="currentColor" />
      </svg>
      <p className="text-body text-ink">{children}</p>
    </div>
  );
}
