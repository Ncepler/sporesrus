/**
 * Placeholder photo frame for the five job-type pages, used until the
 * separate Higgsfield image-generation pass supplies a real photo for
 * each space. Keep the aspect ratio and radius even once real photos are
 * wired in — swap the placeholder body for an <Image> at that point.
 */
export default function SpacePhoto({
  label,
  note,
  className = "",
}: {
  /** Short word shown in the frame, e.g. "Basement". */
  label: string;
  /** What the real photo should show — doubles as the alt text note for this placeholder. */
  note: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder — needs a real photo: ${note}`}
      className={`flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-slider border border-line bg-canvas-deep p-8 text-center ${className}`}
    >
      <span className="font-display text-h2 font-semibold text-ink-soft/60">{label}</span>
      <span className="max-w-[85%] text-small text-ink-soft/70">{note}</span>
    </div>
  );
}
