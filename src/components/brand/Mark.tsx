import { Heart } from "./Heart";

/**
 * The Monkey LoveStack mark. The heart stands in for "Love".
 * "stacked" is the logo sheet's layout: Monkey, heart, Stack.
 * "inline" fits a header: Monkey, heart, Stack on one line.
 */
export function Mark({
  layout = "inline",
  onDark = false,
  drawHeart = false,
  className = "",
}: {
  layout?: "inline" | "stacked";
  onDark?: boolean;
  /** Draw the heart's circuit lines in as the mark scrolls into view. */
  drawHeart?: boolean;
  className?: string;
}) {
  const tone = onDark ? "mark-on-dark" : "";
  if (layout === "stacked") {
    return (
      <span
        role="img"
        aria-label="Monkey LoveStack"
        className={`inline-flex flex-col items-center font-mark font-semibold leading-none ${tone} ${className}`}
      >
        <span className="mark-word-solid text-[1em] text-navy">Monkey</span>
        <Heart draw={drawHeart} className="my-[0.12em] h-[1.15em] w-auto" />
        <span className="mark-word-outline text-[0.82em]">Stack</span>
      </span>
    );
  }
  return (
    <span
      role="img"
      aria-label="Monkey LoveStack"
      className={`inline-flex items-center gap-[0.18em] font-mark font-semibold leading-none ${tone} ${className}`}
    >
      <span className="mark-word-solid text-navy">Monkey</span>
      <Heart draw={drawHeart} className="h-[1.05em] w-auto" />
      <span className="mark-word-outline">Stack</span>
    </span>
  );
}
