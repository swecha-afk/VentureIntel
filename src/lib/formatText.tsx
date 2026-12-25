import React from "react";

/**
 * Strips raw markdown syntax (**bold**, *italic*, __bold__, `code`, [link](url), etc.)
 * returning a clean plain text string.
 */
export function cleanMarkdown(text: string | null | undefined): string {
  if (!text) return "";
  let clean = String(text);
  // Remove markdown bold/italic/code tags
  clean = clean.replace(/(\*\*|__|\*|_|`)/g, "");
  // Remove markdown links [text](url) -> text
  clean = clean.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  // Remove markdown headings
  clean = clean.replace(/^#+\s+/gm, "");
  return clean.trim();
}

/**
 * Parses markdown bold (**text** or __text__) and renders highlighted text elements
 * without literal asterisks.
 */
export function FormattedMarkdownText({
  text,
  className = "",
  highlightClass = "text-[#DFE104] font-bold",
}: {
  text: string | null | undefined;
  className?: string;
  highlightClass?: string;
}) {
  if (!text) return null;

  const raw = String(text);
  // Split by markdown bold pattern: **bold** or __bold__
  const parts = raw.split(/(\*\*.*?\*\*|__.*?__)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (
          (part.startsWith("**") && part.endsWith("**")) ||
          (part.startsWith("__") && part.endsWith("__"))
        ) {
          const content = part.slice(2, -2);
          return (
            <strong key={index} className={highlightClass}>
              {content}
            </strong>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}
