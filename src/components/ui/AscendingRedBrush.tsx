import { cn } from "@/lib/utils";

interface AscendingRedBrushProps {
  size?: "sm" | "md" | "lg";
  align?: "left" | "center";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AscendingRedBrushProps["size"]>, string> = {
  sm: "w-36 sm:w-44",
  md: "w-48 sm:w-60",
  lg: "w-56 sm:w-72",
};

/**
 * Crisp inline SVG dry-brush stroke echoing the upward-slanting red accent line
 * on Samiir Halady's business card (tapered left, fuller textured edge right).
 */
export function AscendingRedBrush({
  size = "md",
  align = "left",
  className,
}: AscendingRedBrushProps) {
  return (
    <svg
      viewBox="0 0 360 28"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={cn(
        "h-auto block select-none",
        SIZE_CLASSES[size],
        align === "center" && "mx-auto",
        className
      )}
    >
      {/* Main upward dry-brush stroke rising gently from left to right */}
      <path
        d="M4 24.5 C46 21.8 112 16.4 188 11.4 C258 6.8 312 4.2 351 3.6 L353 8.8 C306 9.8 248 12.6 182 16.6 C108 20.8 48 23.6 7 25.4 Z"
        fill="#DC2626"
      />
      {/* Upper bristle highlight sliver */}
      <path
        d="M38 20.2 C104 16.0 184 10.8 262 6.6 C302 4.6 332 3.4 349 3.0 L350 4.8 C318 5.6 266 7.8 196 12.0 C128 16.0 74 18.8 42 20.8 Z"
        fill="#E11D21"
        opacity="0.9"
      />
      {/* Subtle lower dry-brush grain & frayed trailing edge */}
      <path
        d="M94 21.4 C156 18.2 232 13.6 312 9.4 C330 8.5 344 8.2 355 8.1 L354 10.6 C332 11.1 286 13.2 214 16.8 C164 19.3 122 21.1 96 22.1 Z"
        fill="#B91C1C"
        opacity="0.72"
      />
      {/* Fine trailing speckles matching physical paint texture */}
      <ellipse cx="22" cy="24.9" rx="7" ry="0.7" fill="#DC2626" opacity="0.75" />
      <ellipse cx="344" cy="11.0" rx="9" ry="0.9" fill="#DC2626" opacity="0.6" />
      <ellipse cx="305" cy="11.8" rx="11" ry="0.6" fill="#E11D21" opacity="0.55" />
    </svg>
  );
}
