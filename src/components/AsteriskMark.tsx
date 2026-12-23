export function AsteriskMark({
  className = "w-4 h-4",
  strokeWidth = 7,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square">
        <line x1="50" y1="6" x2="50" y2="94" />
        <line x1="6" y1="50" x2="94" y2="50" />
        <line x1="18.9" y1="18.9" x2="81.1" y2="81.1" />
        <line x1="81.1" y1="18.9" x2="18.9" y2="81.1" />
      </g>
    </svg>
  );
}
