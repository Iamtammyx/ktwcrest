import { Fragment, type CSSProperties } from "react";

/** Inline custom properties (e.g. `--enter`) without casting at every call. */
export function vars(values: Record<`--${string}`, string | number>) {
  return values as CSSProperties;
}

/**
 * Splits a heading into words that rise into place one after another.
 * Pure CSS (see `.word` in globals.css): it plays on first paint without
 * waiting for JavaScript, and the text stays a normal string for assistive
 * technology and search engines.
 */
export function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      <span className="word">
        <span className="word-inner" style={vars({ "--w": i + delay })}>
          {word}
        </span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}
