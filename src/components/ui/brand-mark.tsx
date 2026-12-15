/** Logo mark — same drawing as app/icon.svg (favicon). */
export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#c8371c" />
      <path
        fill="#f6f2ea"
        fillRule="evenodd"
        d="M8.5 7h9.6a6.4 6.4 0 0 1 2.3 12.38L25 25.5h-5l-4.1-5.6h-3.1v5.6H8.5Zm4.3 3.7v5.6h5.1a2.8 2.8 0 0 0 0-5.6Z"
      />
    </svg>
  );
}
