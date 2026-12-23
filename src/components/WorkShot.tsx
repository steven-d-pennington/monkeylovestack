import Image from "next/image";
import type { Work } from "@/lib/site";
import { Heart } from "./brand/Heart";

/**
 * A project picture in a simple browser frame. Until a real screenshot exists
 * the frame holds a labeled placeholder, never a look-alike image.
 */
export function WorkShot({ item, priority = false }: { item: Work; priority?: boolean }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-token border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-2 truncate text-xs text-muted">{item.address}</span>
      </div>
      <div className="relative" style={{ aspectRatio: "16 / 10" }}>
        {item.image ? (
          <Image
            src={item.image}
            alt={item.alt || `${item.title}: ${item.kind}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority={priority}
          />
        ) : (
          <div
            data-placeholder
            role="img"
            aria-label={`Placeholder: screenshot of ${item.address}`}
            className="placeholder-tile flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted"
          >
            <Heart className="h-12 w-auto" />
            <span>
              <span className="block font-display text-base font-semibold uppercase tracking-wide text-navy">
                Placeholder
              </span>
              {item.pending || `Screenshot of ${item.address}, taken during the build`}
            </span>
          </div>
        )}
      </div>
    </figure>
  );
}
