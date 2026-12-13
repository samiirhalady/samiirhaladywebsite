import { siteSettings } from "@/lib/content";
import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

/** Recognizable green WhatsApp logo (circular speech bubble + phone handset). */
export function WhatsAppIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        d="M8.4 23.6l1.1-4A7.6 7.6 0 1 1 16 23.6a7.5 7.5 0 0 1-3.7-1l-3.9 1z"
        fill="#25D366"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M13.2 11.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.8 2.2.8 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3-.3-.1-1.5-.8-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.8-.1-.3 0-.4.1-.5.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5-.1-.1-.5-1.3-.7-1.7z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official LinkedIn square brand mark. */
export function LinkedInIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/** Official Facebook brand mark. */
export function FacebookIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
    </svg>
  );
}

/** Official Instagram glyph mark. */
export function InstagramIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

/** Official X (Twitter) glyph mark. */
export function XIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

interface SocialLinksProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/** Clickable social platform logo icons opening Samiir's profiles in a new tab. */
export function SocialLinks({
  variant = "light",
  compact = false,
  className,
}: SocialLinksProps) {
  const items = [
    {
      name: "LinkedIn",
      href: siteSettings.social.linkedin,
      icon: LinkedInIcon,
      brandColor: "text-[#0A66C2]",
    },
    {
      name: "Facebook",
      href: siteSettings.social.facebook,
      icon: FacebookIcon,
      brandColor: "text-[#1877F2]",
    },
    {
      name: "Instagram",
      href: siteSettings.social.instagram,
      icon: InstagramIcon,
      brandColor: "text-[#E4405F]",
    },
    {
      name: "X",
      href: siteSettings.social.x,
      icon: XIcon,
      brandColor: variant === "dark" ? "text-white" : "text-navy-900",
    },
  ];

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} profile for Samiir Halady (opens in new tab)`}
            title={item.name}
            className={cn(
              "inline-flex items-center justify-center rounded-lg border transition-all hover:scale-105",
              compact ? "h-8 w-8" : "h-9 w-9",
              variant === "dark"
                ? "border-slate-700 bg-white hover:border-gold shadow-sm"
                : "border-slate-200 bg-white hover:border-navy shadow-xs"
            )}
          >
            <Icon
              className={cn(
                compact ? "h-4 w-4" : "h-[18px] w-[18px]",
                variant === "dark" && item.name === "X"
                  ? "text-navy-900"
                  : item.brandColor
              )}
            />
          </a>
        );
      })}
    </div>
  );
}
