import Image from "next/image";

/**
 * The original Monkey LoveStack logo: Stack hugging the circuit cloud, with
 * the name stacked beside him ("Monkey" over "LoveStack"), as Steven asked.
 * The art is Steven's own logo file (lovestack-trans.png), not a redraw.
 */
export function Logo({
  size = "md",
  light = false,
  showName = true,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  light?: boolean;
  showName?: boolean;
  className?: string;
}) {
  const art = { sm: 40, md: 52, lg: 96 }[size];
  const text = { sm: "text-lg", md: "text-[1.4rem]", lg: "text-4xl" }[size];
  return (
    <span
      role={showName ? "img" : undefined}
      aria-label={showName ? "Monkey LoveStack" : undefined}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      {/* On dark backgrounds Stack's navy fur would vanish, so he sits on a light tile. */}
      <span className={light ? "ds-logo-tile" : "contents"}>
        <Image
          src="/brand/stack-original-sm.webp"
          alt={showName ? "" : "Monkey LoveStack"}
          width={art}
          height={Math.round(art * 1.22)}
          priority
        />
      </span>
      {showName ? (
        <span className={`ds-wordmark ${light ? "ds-wordmark-light" : ""} ${text}`}>
          <span className="ds-wordmark-top">Monkey</span>{" "}
          <span className="ds-wordmark-bottom">LoveStack</span>
        </span>
      ) : null}
    </span>
  );
}
