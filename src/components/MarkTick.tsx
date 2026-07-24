interface MarkTickProps {
  className?: string;
  size?: number;
}

/**
 * A hand-drawn red marking-pen tick, the recurring signature motif of the
 * site: every real result on this page has been "marked correct" like an
 * exam script. Animates its stroke in when it enters view.
 */
export default function MarkTick({ className = "", size = 28 }: MarkTickProps) {
  return (
    <svg
      className={`mark-tick ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 20.5C9.5 24 12.5 27.5 15 31C20.5 22 27 12.5 35 6"
        stroke="var(--red)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
