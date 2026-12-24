type ArrowIconProps = { color?: string; size?: number };

/** Right arrow used in buttons and links. */
export function ArrowIcon({ color = "currentColor", size = 16 }: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
