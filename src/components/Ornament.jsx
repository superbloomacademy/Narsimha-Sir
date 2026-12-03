// Heritage ornaments, drawn for this site (no icon pack).
// All use currentColor, so they follow the palette.

/* Centre divider: two rules meeting a muggu (kolam) diamond with dots. */
export function Divider({ className = '' }) {
  return (
    <svg className={`orn-divider ${className}`} viewBox="0 0 240 28" aria-hidden="true">
      <path d="M0 14H86M154 14H240" stroke="currentColor" strokeWidth="1" />
      <path d="M86 14l6-4 6 4-6 4z M142 14l6-4 6 4-6 4z" fill="currentColor" />
      <path d="M120 2l12 12-12 12-12-12z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M120 7l7 7-7 7-7-7z" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="120" cy="14" r="2.2" fill="var(--kumkum)" />
      <circle cx="104" cy="14" r="1.6" fill="currentColor" />
      <circle cx="136" cy="14" r="1.6" fill="currentColor" />
      <path d="M100 14q-4-6 -10-6M140 14q4-6 10-6M100 14q-4 6 -10 6M140 14q4 6 10 6" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/* Small finial that sits on top of the portrait arch (kalasha silhouette). */
export function Finial({ className = '' }) {
  return (
    <svg className={`orn-finial ${className}`} viewBox="0 0 40 44" aria-hidden="true">
      <path d="M20 2c3 4 3 7 0 9c-3-2-3-5 0-9z" fill="currentColor" />
      <path d="M12 16h16M14 20h12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 24c0 8 4 14 10 14s10-6 10-14z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="30" r="2.4" fill="var(--kumkum)" />
      <path d="M6 42h28" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* Corner flourish for panels. */
export function Corner({ className = '' }) {
  return (
    <svg className={`orn-corner ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M2 46V2h44" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 46V8h38" fill="none" stroke="currentColor" strokeWidth=".8" />
      <path d="M8 8l8 8" stroke="currentColor" strokeWidth="1" />
      <circle cx="18" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}
