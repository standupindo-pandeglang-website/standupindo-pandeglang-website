import { useLayoutEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  className?: string;
  wrapLines?: number;
}

export function MarqueeText({ text, className = '', wrapLines }: Props) {
  const viewportRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [duration, setDuration] = useState(14);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const measuredText = textRef.current;
    if (!viewport || !measuredText) return;

    const updateOverflow = () => {
      if (wrapLines) {
        const styles = window.getComputedStyle(measuredText);
        const lineHeight = Number.parseFloat(styles.lineHeight);
        const fontSize = Number.parseFloat(styles.fontSize);
        const measuredLineHeight = Number.isFinite(lineHeight) ? lineHeight : fontSize * 1.2;
        const maxHeight = measuredLineHeight * wrapLines;
        setIsOverflowing(measuredText.scrollHeight > maxHeight + 1);
      } else {
        setIsOverflowing(measuredText.scrollWidth > viewport.clientWidth + 1);
      }
      const textWidth = measuredText.scrollWidth;
      setDuration(Math.max(8, textWidth / 32));
    };

    updateOverflow();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateOverflow);
      observer.observe(viewport);
      observer.observe(measuredText);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateOverflow);
    return () => window.removeEventListener('resize', updateOverflow);
  }, [text, wrapLines]);

  return (
    <span
      ref={viewportRef}
      className={`marquee-text ${className}`}
      title={text}
      data-overflow={isOverflowing}
      data-wrap-lines={wrapLines || undefined}
    >
      {wrapLines && !isOverflowing ? (
        <span className="marquee-text__wrapped" style={{ WebkitLineClamp: wrapLines }}>{text}</span>
      ) : (
        <span className="marquee-text__track" style={{ animationDuration: `${duration}s` }}>
          <span className="marquee-text__copy">
            <span className="marquee-text__content">{text}</span>
          </span>
          {isOverflowing && (
            <span className="marquee-text__copy" aria-hidden="true">
              <span className="marquee-text__content">{text}</span>
            </span>
          )}
        </span>
      )}
      {wrapLines && <span ref={textRef} className="marquee-text__measure" aria-hidden="true">{text}</span>}
      {!wrapLines && <span ref={textRef} className="marquee-text__measure marquee-text__measure--single-line" aria-hidden="true">{text}</span>}
    </span>
  );
}
