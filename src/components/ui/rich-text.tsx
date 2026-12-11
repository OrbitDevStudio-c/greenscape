import { Fragment, type ReactNode } from "react";

/**
 * Renders a content string where `<em>…</em>` marks accent words.
 * Parsed into React elements (never injected as HTML), so content files
 * stay simple and output stays safe.
 */
export function RichText({ text }: { text: string }): ReactNode {
  const parts = text.split(/(<em>.*?<\/em>)/g).filter(Boolean);
  return parts.map((part, i) => {
    const match = part.match(/^<em>(.*?)<\/em>$/);
    return match ? <em key={i}>{match[1]}</em> : <Fragment key={i}>{part}</Fragment>;
  });
}

/** Plain-text version of a rich string (for alt text, metadata, aria labels). */
export const stripRich = (text: string) => text.replace(/<\/?em>/g, "");
