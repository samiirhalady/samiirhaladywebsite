interface HighlightedTextProps {
  text: string;
  highlights: string[];
  highlightClassName?: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Renders text with specified key phrases highlighted in Brand Gold
 * while keeping the surrounding title in Logo Blue or contrasting ink.
 */
export function HighlightedText({
  text,
  highlights,
  highlightClassName = "text-gold",
}: HighlightedTextProps) {
  const cleanHighlights = highlights
    .map((h) => h.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (cleanHighlights.length === 0) {
    return <>{text}</>;
  }

  const pattern = new RegExp(
    `(${cleanHighlights.map(escapeRegExp).join("|")})`,
    "gi"
  );
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        const isMatch = cleanHighlights.some(
          (h) => h.toLowerCase() === part.toLowerCase()
        );
        return isMatch ? (
          <span key={`${index}-${part}`} className={highlightClassName}>
            {part}
          </span>
        ) : (
          <span key={`${index}-${part}`}>{part}</span>
        );
      })}
    </>
  );
}
