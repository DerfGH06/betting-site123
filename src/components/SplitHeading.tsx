import { forwardRef } from 'react';

type SplitHeadingProps = {
  as?: 'h1' | 'h2' | 'h3';
  lines: string[];
  accentWords?: string[];
  lineClassNames?: (string | undefined)[];
  className?: string;
  accentClassName?: string;
  id?: string;
};

/**
 * Renders a headline as masked word spans so GSAP can reveal it word by word.
 * Content is visible by default; motion is applied only by the section timelines.
 */
export const SplitHeading = forwardRef<HTMLHeadingElement, SplitHeadingProps>(function SplitHeading(
  {
    as: Tag = 'h2',
    lines,
    accentWords = [],
    lineClassNames = [],
    className = '',
    accentClassName = 'text-gold',
    id,
  },
  ref,
) {
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, lineIndex) => (
        <span
          key={`${line}-${lineIndex}`}
          className={`block overflow-hidden pb-[0.09em] -mb-[0.09em] ${lineClassNames[lineIndex] ?? ''}`}
        >
          <span className="block">
            {line.split(' ').map((word, wordIndex) => {
              const isAccent = accentWords.includes(word);
              return (
                <span
                  key={`${word}-${wordIndex}`}
                  className="inline-block overflow-hidden pb-[0.07em] -mb-[0.07em] pr-[0.2em] align-bottom last:pr-0"
                >
                  <span
                    className={`split-word inline-block will-change-transform ${
                      isAccent ? accentClassName : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </span>
        </span>
      ))}
    </Tag>
  );
});
