/** Ordmärket "språkstudier": en orange uppslagen bok ersätter ringen över å. Boken är den enda färgen. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[1.7rem] leading-none tracking-[-0.005em] ${className}`}>
      <span aria-hidden="true">
        spr
        <span className="relative inline-block">
          a
          <svg
            viewBox="0 0 24 11"
            className="absolute left-1/2 top-[0.075em] w-[0.47em] -translate-x-1/2 text-sol"
            fill="currentColor"
          >
            <path d="M0 1Q6 .2 11.3 2.2V11Q6 9.2 0 10Z" />
            <path d="M24 1Q18 .2 12.7 2.2V11Q18 9.2 24 10Z" />
          </svg>
        </span>
        kstudier
      </span>
      <span className="sr-only">Språkstudier</span>
    </span>
  );
}
