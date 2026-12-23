/** Line icons for the design system: 24px grid, 2px stroke, round ends. */
const PATHS: Record<string, string[]> = {
  site: ["M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z", "M3 8.5h18", "M7 12.5h6", "M7 16h10"],
  store: ["M4 9.5 5.5 4h13L20 9.5", "M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0", "M5 11.5V20h14v-8.5", "M10 20v-5h4v5"],
  calendar: ["M4.5 6h15A1.5 1.5 0 0 1 21 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-11A1.5 1.5 0 0 1 4.5 6z", "M3 10.5h18", "M8 3.5v4", "M16 3.5v4", "m9 15 2 2 4-4"],
  app: ["M5 3.5h6v7H5z", "M13 3.5h6v4h-6z", "M13 10.5h6v10h-6z", "M5 13.5h6v7H5z"],
  phone: ["M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5z", "M11 18.5h2"],
  search: ["M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z", "m15.5 15.5 5 5"],
  pencil: ["m4 20 1-4.5L16 4.5a2.1 2.1 0 0 1 3 3L8 18.5z", "m14 6.5 3 3"],
  key: ["M8 15.5a4.5 4.5 0 1 1 3.9-6.7", "M11.9 8.8H21v3h-2v2.5h-3v-2.5h-4.1", "M7.5 11h.01"],
  check: ["m5 12.5 4.5 4.5L19 7.5"],
};

export function Icon({ name, className = "size-6" }: { name: keyof typeof PATHS | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(PATHS[name] ?? PATHS.check).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
