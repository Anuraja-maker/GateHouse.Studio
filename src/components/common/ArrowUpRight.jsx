// External-link arrow drawn as SVG, so phones never swap it for a coloured emoji.
// Inherits the text colour and scales with the font size.
export default function ArrowUpRight({ className = "" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block h-[0.8em] w-[0.8em] align-[-0.05em] ${className}`}
    >
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}
