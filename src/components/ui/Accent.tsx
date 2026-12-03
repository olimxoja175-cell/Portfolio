import { Fragment } from "react";

/** Splits "Let’s *talk.*" into plain and accented parts. */
export function splitAccent(text: string) {
  return text.split(/(\*[^*]+\*)/g).flatMap((part) =>
    part ? [{ text: part.startsWith("*") && part.endsWith("*") ? part.slice(1, -1) : part, accent: /^\*.+\*$/.test(part) }] : [],
  );
}

/** Text with words wrapped in *asterisks* set in the accent colour. */
export default function Accent({ text, className = "text-accent-ink" }: { text: string; className?: string }) {
  return (
    <>
      {splitAccent(text).map((part, i) =>
        part.accent ? (
          <span key={i} className={className}>
            {part.text}
          </span>
        ) : (
          <Fragment key={i}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

/** The same text with the asterisks removed, for attributes and metadata. */
export const plain = (text: string) => text.replace(/\*/g, "");
