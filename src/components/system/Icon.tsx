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
  cake: ["M4 20h16", "M5 20v-7a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 13v7", "M5 15.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0", "M12 11.5V8", "M12 5.5c.9-.9.9-1.9 0-3-.9 1.1-.9 2.1 0 3z"],
  scissors: ["M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "M6.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "M8.6 7.9 20 17", "M8.6 16.1 20 7"],
  hammer: ["m14 6.5 3.5 3.5", "M12.5 5 15 2.5l2 2 1.5-1 2 2-1 1.5 2 2L19 11.5", "M15.5 8 5 18.5a1.4 1.4 0 0 0 2 2L17.5 10"],
  heart: ["M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"],
  people: ["M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M3 20a6 6 0 0 1 12 0", "M16 4.3a3.5 3.5 0 0 1 0 6.4", "M18 14.3A6 6 0 0 1 21 20"],
  spark: ["M12 3.5 13.8 10 20.5 12l-6.7 2L12 20.5 10.2 14 3.5 12l6.7-2z", "M19 3.5v3", "M17.5 5h3"],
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
