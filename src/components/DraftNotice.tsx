/** Shown on every page before launch so nobody mistakes draft words for final ones. */
export function DraftNotice() {
  return (
    <aside aria-label="Draft notice" className="bg-navy px-4 py-2 text-center text-sm text-heart-line">
      <strong>Draft.</strong> Words and pictures are stand-ins until launch.
    </aside>
  );
}
